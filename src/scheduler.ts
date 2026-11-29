import type { ParsedCron, CronOptions } from "./types.js";
import { parse } from "./parser.js";
import { matches, getDaysInMonth } from "./matcher.js";
import { convertToTimezone, convertFromTimezone } from "./timezone.js";

const MAX_ITERATIONS = 1000;

type Direction = "next" | "prev";

/** Lowest allowed value >= t in `mask`, or null. */
function maskNext(mask: number, t: number): number | null {
  if (t > 31) return null; // beyond every bit (e.g. day 32); 1<<32 would wrap
  const m = mask & ~((1 << t) - 1);
  return m === 0 ? null : 31 - Math.clz32(m & -m);
}

/** Highest allowed value <= t in `mask`, or null. t must be <= 30. */
function maskPrev(mask: number, t: number): number | null {
  const m = mask & ((1 << (t + 1)) - 1);
  return m === 0 ? null : 31 - Math.clz32(m);
}

/** Highest allowed day <= t; t=31 would overflow maskPrev's 1<<(t+1). */
function maskPrevDay(mask: number, t: number): number | null {
  if (t >= 31) return (mask >>> 31) & 1 ? 31 : maskPrev(mask, 30);
  return maskPrev(mask, t);
}

/** findNext/findPrevious over the two-word minute mask. */
function minuteNext(st: St, t: number, next: boolean): number | null {
  if (next) {
    if (t < 30) {
      const v = maskNext(st.mLo, t);
      if (v !== null) return v;
    }
    const v = maskNext(st.mHi, t < 30 ? 0 : t - 30);
    return v === null ? null : v + 30;
  }
  if (t >= 30) {
    const v = maskPrev(st.mHi, t - 30);
    if (v !== null) return v + 30;
  }
  return maskPrev(st.mLo, t < 30 ? t : 29);
}

/** Local-wall minus UTC offset in minutes at `instant` for `tz`. */
function tzOffsetMinutes(instant: Date, tz: string): number {
  return (convertToTimezone(instant, tz).getTime() - instant.getTime()) / 60000;
}

/** Next match strictly after `from`, with DST fall-back ambiguity re-resolve. */
function nextFrom(parsed: ParsedCron, from: Date, tz?: string, expression?: string): Date {
  const fromMs = from.getTime();
  const baseMs = tz !== undefined ? convertToTimezone(from, tz).getTime() : fromMs;
  const startMs = Math.floor(baseMs / 60000) * 60000 + 60000;

  const result = findMatchMs(parsed, startMs, "next", tz, expression);

  // DST fall-back: the matched wall minute may occur twice; if the conversion picked
  // the earlier pass (<= from), jump by the actual transition size (offset delta).
  if (tz !== undefined && result.getTime() <= fromMs) {
    const shift =
      tzOffsetMinutes(result, tz) - tzOffsetMinutes(new Date(result.getTime() + 24 * 3600000), tz);
    const candidate = new Date(result.getTime() + shift * 60000);
    if (candidate.getTime() > from.getTime() && matches(parsed, convertToTimezone(candidate, tz))) {
      return candidate;
    }
  }

  return result;
}

/** Get the next execution time for a cron expression. Throws if expression or timezone is invalid, or if no match is found within iteration limit. */
export function nextRun(expression: string, options?: CronOptions): Date {
  const parsed = parse(expression);
  return nextFrom(parsed, options?.from || new Date(), options?.timezone, expression);
}

/** Get the previous execution time for a cron expression. Throws if expression or timezone is invalid, or if no match is found within iteration limit. */
export function previousRun(expression: string, options?: CronOptions): Date {
  const parsed = parse(expression);

  const from = options?.from || new Date();
  const tz = options?.timezone;
  const fromMs = from.getTime();
  const baseMs = tz !== undefined ? convertToTimezone(from, tz).getTime() : fromMs;
  // The current minute counts as "previous" unless `from` is exactly on its boundary.
  const startMs = fromMs % 60000 === 0 ? baseMs - 60000 : Math.floor(baseMs / 60000) * 60000;

  return findMatchMs(parsed, startMs, "prev", tz, expression);
}

/** Get next N execution times. Throws if expression or timezone is invalid. */
export function nextRuns(expression: string, count: number, options?: CronOptions): Date[] {
  if (count <= 0) return [];

  const parsed = parse(expression);
  const tz = options?.timezone;

  const results: Date[] = [];

  if (tz === undefined) {
    const first = nextFrom(parsed, options?.from || new Date(), undefined, expression);
    results.push(first);
    let cursorMs = first.getTime() + 60000;
    for (let i = 1; i < count; i++) {
      const next = findMatchMs(parsed, cursorMs, "next", undefined, expression);
      results.push(next);
      cursorMs = next.getTime() + 60000;
    }
    return results;
  }

  let current = options?.from || new Date();
  for (let i = 0; i < count; i++) {
    const next = nextFrom(parsed, current, tz, expression);
    results.push(next);
    current = next;
  }
  return results;
}

/** Check if a date matches the cron expression. Throws if expression or timezone is invalid. */
export function isMatch(
  expression: string,
  date: Date,
  options?: Pick<CronOptions, "timezone">,
): boolean {
  const parsed = parse(expression);

  const tz = options?.timezone;
  const checkDate = tz !== undefined ? convertToTimezone(date, tz) : new Date(date);
  return matches(parsed, checkDate);
}

/** Find matching time using smart field-increment algorithm (integer-time loop). */
function findMatchMs(
  parsed: ParsedCron,
  startMs: number,
  dir: Direction,
  tz?: string,
  expression?: string,
): Date {
  const next = dir === "next";
  const st: St = {
    year: 0,
    month: 0,
    day: 0,
    hour: 0,
    minute: 0,
    weekday: 0,
    mLo: 0,
    mHi: 0,
    hourMask: 0,
    dayMask: 0,
    monthMask: 0,
    weekdayMask: 0,
  };
  stFromMs(st, startMs);
  buildMasks(parsed, st);

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    if (intMatches(parsed, st)) {
      const ms =
        i === 0
          ? startMs
          : daysFromCivil(st.year, st.month, st.day) * 86400000 +
            st.hour * 3600000 +
            st.minute * 60000;
      return tz !== undefined ? convertFromTimezone(new Date(ms), tz) : new Date(ms);
    }
    intAdvanceDate(parsed, st, next);
  }
  throw new Error(`No match found for "${expression}" within iteration limit`);
}

/** Days since 1970-01-01 from civil date (Howard Hinnant), month 0-indexed. */
function daysFromCivil(y: number, m: number, d: number): number {
  const mm = m + 1;
  const y2 = y - (mm <= 2 ? 1 : 0);
  const era = Math.floor(y2 / 400);
  const yoe = y2 - era * 400;
  const mp = mm + (mm > 2 ? -3 : 9);
  const doy = (((153 * mp + 2) / 5) | 0) + d - 1;
  const doe = yoe * 365 + ((yoe / 4) | 0) - ((yoe / 100) | 0) + doy;
  return era * 146097 + doe - 719468;
}

interface St {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number; // maintained alongside day — replaces per-iteration weekdayOf()
  // Bitmask mirrors of the parsed fields (bit v = value v allowed); minute is
  // split into two 30-bit words. Wildcards get full-range constants.
  mLo: number;
  mHi: number;
  hourMask: number;
  dayMask: number;
  monthMask: number;
  weekdayMask: number;
}

function buildMasks(parsed: ParsedCron, st: St): void {
  if (parsed.minuteIsWildcard) {
    st.mLo = 0x3fffffff;
    st.mHi = 0x3fffffff;
  } else {
    let lo = 0;
    let hi = 0;
    for (let i = 0; i < parsed.minute.length; i++) {
      const v = parsed.minute[i];
      if (v < 30) lo |= 1 << v;
      else hi |= 1 << (v - 30);
    }
    st.mLo = lo;
    st.mHi = hi;
  }
  if (parsed.hourIsWildcard) st.hourMask = 0xffffff;
  else {
    let m = 0;
    for (let i = 0; i < parsed.hour.length; i++) m |= 1 << parsed.hour[i];
    st.hourMask = m;
  }
  if (parsed.dayIsWildcard) st.dayMask = 0xfffffffe; // bits 1..31 (sign bit = day 31)
  else {
    let m = 0;
    for (let i = 0; i < parsed.day.length; i++) m |= 1 << parsed.day[i];
    st.dayMask = m;
  }
  if (parsed.monthIsWildcard) st.monthMask = 0xfff;
  else {
    let m = 0;
    for (let i = 0; i < parsed.month.length; i++) m |= 1 << parsed.month[i];
    st.monthMask = m;
  }
  if (parsed.weekdayIsWildcard) st.weekdayMask = 0x7f;
  else {
    let m = 0;
    for (let i = 0; i < parsed.weekday.length; i++) m |= 1 << parsed.weekday[i];
    st.weekdayMask = m;
  }
}

/** Decompose epoch-ms into civil fields (Hinnant civil_from_days); avoids Date API. */
function stFromMs(st: St, ms: number): void {
  const days = Math.floor(ms / 86400000);
  const z = days + 719468;
  const era = Math.floor(z / 146097);
  const doe = z - era * 146097;
  const yoe = ((doe - ((doe / 1460) | 0) + ((doe / 36524) | 0) - ((doe / 146096) | 0)) / 365) | 0;
  const doy = doe - (365 * yoe + ((yoe / 4) | 0) - ((yoe / 100) | 0));
  const mp = ((5 * doy + 2) / 153) | 0;
  const day = doy - (((153 * mp + 2) / 5) | 0) + 1;
  const m = mp < 10 ? mp + 3 : mp - 9;
  st.year = yoe + era * 400 + (m <= 2 ? 1 : 0);
  st.month = m - 1;
  st.day = day;
  st.weekday = ((days % 7) + 11) % 7; // 1970-01-01 was a Thursday (=4)
  const rem = ms - days * 86400000;
  st.hour = (rem / 3600000) | 0;
  st.minute = ((rem / 60000) | 0) % 60;
}

/** Match check on integer fields via bitmask tests; wildcard fields skip. */
function intMatches(parsed: ParsedCron, st: St): boolean {
  if (!parsed.minuteIsWildcard) {
    const mi = st.minute;
    if (((mi < 30 ? st.mLo >>> mi : st.mHi >>> (mi - 30)) & 1) === 0) return false;
  }
  if (!parsed.hourIsWildcard && ((st.hourMask >>> st.hour) & 1) === 0) return false;
  if (!parsed.monthIsWildcard && ((st.monthMask >>> st.month) & 1) === 0) return false;
  if (!parsed.dayIsWildcard && !parsed.weekdayIsWildcard) {
    if (((st.dayMask >>> st.day) & 1) !== 0) return true;
    return ((st.weekdayMask >>> st.weekday) & 1) !== 0;
  }
  if (!parsed.dayIsWildcard) return ((st.dayMask >>> st.day) & 1) !== 0;
  if (!parsed.weekdayIsWildcard) return ((st.weekdayMask >>> st.weekday) & 1) !== 0;
  return true;
}

/** Integer translation of the advance/moveToDay/moveToMonth/resetToMonthBoundary cascade. */
function intAdvanceDate(parsed: ParsedCron, st: St, next: boolean): void {
  const off = next ? 1 : -1;
  const bHour = next ? parsed.hour[0] : parsed.hour[parsed.hour.length - 1];
  const bMin = next ? parsed.minute[0] : parsed.minute[parsed.minute.length - 1];

  // Month mismatch
  if (!parsed.monthIsWildcard && ((st.monthMask >>> st.month) & 1) === 0) {
    const targetMonth = next
      ? maskNext(st.monthMask, st.month + 1)
      : maskPrev(st.monthMask, st.month - 1);
    if (targetMonth !== null) {
      intResetToMonthBoundary(parsed, st, st.year, targetMonth, next, bHour, bMin);
    } else {
      const boundaryMonth = next ? parsed.month[0] : parsed.month[parsed.month.length - 1];
      intResetToMonthBoundary(parsed, st, st.year + off, boundaryMonth, next, bHour, bMin);
    }
    return;
  }

  const dim = getDaysInMonth(st.year, st.month);

  // Day/Weekday mismatch (with daysInMonth bound)
  const dayIn = ((st.dayMask >>> st.day) & 1) !== 0 && st.day <= dim;
  let dayOk: boolean;
  if (!parsed.dayIsWildcard && !parsed.weekdayIsWildcard) {
    dayOk = dayIn || ((st.weekdayMask >>> st.weekday) & 1) !== 0;
  } else if (!parsed.dayIsWildcard) {
    dayOk = dayIn;
  } else if (!parsed.weekdayIsWildcard) {
    dayOk = ((st.weekdayMask >>> st.weekday) & 1) !== 0;
  } else {
    dayOk = true;
  }
  if (!dayOk) {
    intMoveToDay(parsed, st, next, dim, bHour, bMin);
    return;
  }

  // Hour mismatch
  if (!parsed.hourIsWildcard && ((st.hourMask >>> st.hour) & 1) === 0) {
    const targetHour = next
      ? maskNext(st.hourMask, st.hour + 1)
      : maskPrev(st.hourMask, st.hour - 1);
    if (targetHour !== null) {
      st.hour = targetHour;
      st.minute = bMin;
    } else {
      intMoveToDay(parsed, st, next, dim, bHour, bMin);
    }
    return;
  }

  // Minute mismatch. Reaching here means month/day/hour all matched, so intMatches
  // returned false solely because the minute differs — the minute can never already
  // match here (that would imply intMatches was true and this function never ran).
  const targetMinute = minuteNext(st, st.minute + off, next);
  if (targetMinute !== null) {
    st.minute = targetMinute;
  } else {
    const targetHour = next
      ? maskNext(st.hourMask, st.hour + 1)
      : maskPrev(st.hourMask, st.hour - 1);
    if (targetHour !== null) {
      st.hour = targetHour;
      st.minute = bMin;
    } else {
      intMoveToDay(parsed, st, next, dim, bHour, bMin);
    }
  }
}

function intMoveToDay(
  parsed: ParsedCron,
  st: St,
  next: boolean,
  daysInMonth: number,
  bHour: number,
  bMin: number,
): void {
  const off = next ? 1 : -1;
  const inOrMode = !parsed.dayIsWildcard && !parsed.weekdayIsWildcard;
  let targetDay: number | null;
  if (inOrMode) {
    const t = st.day + off;
    if (next && t > daysInMonth) targetDay = null;
    else if (!next && t < 1) targetDay = null;
    else targetDay = t;
  } else {
    targetDay = next ? maskNext(st.dayMask, st.day + 1) : maskPrevDay(st.dayMask, st.day - 1);
  }
  const dayIsValid = next ? targetDay !== null && targetDay <= daysInMonth : targetDay !== null;
  if (dayIsValid) {
    st.weekday = (st.weekday + ((targetDay! - st.day) % 7) + 7) % 7;
    st.day = targetDay!;
    st.hour = bHour;
    st.minute = bMin;
  } else {
    const targetMonth = next
      ? maskNext(st.monthMask, st.month + 1)
      : maskPrev(st.monthMask, st.month - 1);
    if (targetMonth !== null) {
      intResetToMonthBoundary(parsed, st, st.year, targetMonth, next, bHour, bMin);
    } else {
      const boundaryMonth = next ? parsed.month[0] : parsed.month[parsed.month.length - 1];
      intResetToMonthBoundary(parsed, st, st.year + off, boundaryMonth, next, bHour, bMin);
    }
  }
}

function intResetToMonthBoundary(
  parsed: ParsedCron,
  st: St,
  year: number,
  month: number,
  next: boolean,
  bHour: number,
  bMin: number,
): void {
  st.year = year;
  st.month = month;
  const dim = getDaysInMonth(year, month);
  const inOrMode = !parsed.dayIsWildcard && !parsed.weekdayIsWildcard;
  if (next) {
    const startDay = inOrMode ? 1 : parsed.day[0];
    st.day = Math.min(startDay, dim);
  } else {
    const startDay = inOrMode ? dim : maskPrevDay(st.dayMask, dim);
    if (startDay === null) {
      const off = -1;
      const targetMonth = maskPrev(st.monthMask, month + off);
      if (targetMonth !== null) {
        intResetToMonthBoundary(parsed, st, year, targetMonth, next, bHour, bMin);
      } else {
        const boundaryMonth = parsed.month[parsed.month.length - 1];
        intResetToMonthBoundary(parsed, st, year + off, boundaryMonth, next, bHour, bMin);
      }
      return;
    }
    st.day = startDay;
  }
  st.weekday = ((daysFromCivil(year, month, st.day) % 7) + 11) % 7;
  st.hour = bHour;
  st.minute = bMin;
}
