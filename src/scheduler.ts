import type { ParsedCron, CronOptions } from "./types.js";
import { parse } from "./parser.js";
import { matches, getDaysInMonth } from "./matcher.js";
import { convertToTimezone, convertFromTimezone } from "./timezone.js";

const MAX_ITERATIONS = 1000;

type Direction = "next" | "prev";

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

/** First value >= t (next) or last value <= t (prev) in a sorted list, or -1. */
function seek(a: number[], t: number, next: boolean): number {
  if (next) {
    for (let i = 0; i < a.length; i++) if (a[i] >= t) return a[i];
  } else {
    for (let i = a.length - 1; i >= 0; i--) if (a[i] <= t) return a[i];
  }
  return -1;
}

function toMask(a: number[]): number {
  let m = 0;
  for (let i = 0; i < a.length; i++) m |= 1 << a[i];
  return m;
}

/** Solve time-of-day first (at most one day carry), then walk months with a day bitmask. */
function findMatchMs(
  parsed: ParsedCron,
  startMs: number,
  dir: Direction,
  tz?: string,
  expression?: string,
): Date {
  const next = dir === "next";
  const { minute, hour } = parsed;
  const firstMin = next ? minute[0] : minute[minute.length - 1];
  const firstHour = next ? hour[0] : hour[hour.length - 1];
  let days = Math.floor(startMs / 86400000);
  const tod = ((startMs - days * 86400000) / 60000) | 0;
  const h0 = (tod / 60) | 0;
  let h = parsed.hourIsWildcard ? h0 : seek(hour, h0, next);
  let m = firstMin;
  if (h === h0) {
    m = parsed.minuteIsWildcard ? tod - h0 * 60 : seek(minute, tod - h0 * 60, next);
    if (m < 0) {
      m = firstMin;
      h = seek(hour, next ? h0 + 1 : h0 - 1, next);
    }
  }
  if (h < 0) {
    h = firstHour;
    days += next ? 1 : -1;
  }

  if (!(parsed.dayIsWildcard && parsed.monthIsWildcard && parsed.weekdayIsWildcard)) {
    const found = findDay(parsed, days, next);
    if (found !== found)
      throw new Error(`No match found for "${expression}" within iteration limit`);
    if (found !== days) {
      days = found;
      h = firstHour;
      m = firstMin;
    }
  }
  const date = new Date(days * 86400000 + h * 3600000 + m * 60000);
  return tz !== undefined ? convertFromTimezone(date, tz) : date;
}

/** Nearest matching epoch-day at or after/before `days`; NaN if none. */
function findDay(parsed: ParsedCron, days: number, next: boolean): number {
  // civil_from_days (Howard Hinnant)
  const z = days + 719468;
  const era = Math.floor(z / 146097);
  const doe = (z - era * 146097) | 0;
  const yoe = ((doe - ((doe / 1460) | 0) + ((doe / 36524) | 0) - ((doe / 146096) | 0)) / 365) | 0;
  const doy = doe - (365 * yoe + ((yoe / 4) | 0) - ((yoe / 100) | 0));
  const mp = ((5 * doy + 2) / 153) | 0;
  let day = doy - (((153 * mp + 2) / 5) | 0) + 1;
  let month = mp < 10 ? mp + 2 : mp - 10;
  let year = yoe + era * 400 + (month < 2 ? 1 : 0);

  const monthMask = toMask(parsed.month);
  const dayMask = parsed.dayIsWildcard ? 0 : toMask(parsed.day);
  const weekdayMask = parsed.weekdayIsWildcard ? 0 : toMask(parsed.weekday);
  const any = dayMask === 0 && weekdayMask === 0 ? -1 : 0;

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const dim = getDaysInMonth(year, month);
    if (day === 0) day = dim; // entered from the following month
    if ((monthMask >>> month) & 1) {
      // Project weekdays onto this month's day bits, OR with the day-of-month bits.
      let bits = dayMask | any;
      if (weekdayMask !== 0) {
        const w1 = (((days - day + 5) % 7) + 7) % 7; // weekday of day 1
        let p = (((weekdayMask | (weekdayMask << 7)) >>> w1) & 127) << 1;
        p |= p << 7;
        bits |= p | (p << 14) | (p << 28);
      }
      bits = next ? bits & (-1 << day) : bits & (-1 >>> (31 - day)) & -2;
      if (bits !== 0) {
        const d = 31 - Math.clz32(next ? bits & -bits : bits);
        if (d <= dim) return days + d - day;
      }
    }
    if (next) {
      days += dim - day + 1;
      day = 1;
      if (++month > 11) {
        month = 0;
        year++;
      }
    } else {
      days -= day;
      day = 0;
      if (--month < 0) {
        month = 11;
        year--;
      }
    }
  }
  return NaN;
}
