# Benchmark

> Tested with deno v2.9.9, cron-fast v3.17.0, croner v11.1.0, cron-parser v5.10.7, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by Deno.bench().

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~6 506k     | baseline      |
| cron-schedule | ~259k       | 25.1x faster  |
| cron-parser   | ~42k        | 153.5x faster |
| croner        | ~69k        | 94.5x faster  |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast |
| ------------- | ----------- | ------------ |
| **cron-fast** | ~111k       | baseline     |
| cron-schedule | ~5k         | 22.9x faster |
| cron-parser   | ~1k         | 87.4x faster |
| croner        | ~1k         | 83.0x faster |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~6 649k     | baseline      |
| cron-schedule | ~207k       | 32.2x faster  |
| cron-parser   | ~45k        | 148.6x faster |
| croner        | ~65k        | 101.6x faster |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~20 628k    | baseline      |
| cron-schedule | ~511k       | 40.4x faster  |
| cron-parser   | ~127k       | 162.4x faster |
| croner        | ~104k       | 197.4x faster |
| cron-validate | ~1 570k     | 13.1x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~22 242k    | baseline      |
| cron-schedule | ~588k       | 37.9x faster  |
| cron-parser   | ~157k       | 141.7x faster |
| croner        | ~97k        | 230.3x faster |
| cron-validate | ~1 374k     | 16.2x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 078k    | baseline      |
| cron-schedule | ~356k       | 50.8x faster  |
| cron-parser   | ~90k        | 200.1x faster |
| croner        | ~75k        | 240.7x faster |
| cron-validate | ~1 301k     | 13.9x faster  |

Run benchmarks yourself: `pnpm bench:deno`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser | croner |
| ------------ | --------: | ------------: | ----------: | -----: |
| * * * * *    |   ~9 676k |       ~106k ✓ |      ~40k ✓ | ~70k ✓ |
| 0 0 1 * *    |   ~6 576k |       ~325k ✓ |      ~20k ✓ | ~76k ✓ |
| 0 12 31 * *  |   ~5 816k |       ~338k ✓ |       ~8k ✓ | ~66k ✓ |
| */15 * * * * |   ~5 966k |       ~179k ✓ |      ~75k ✓ | ~74k ✓ |
| 0 9 * * *    |   ~6 901k |       ~272k ✓ |      ~54k ✓ | ~73k ✓ |
| 0 9 15 * 1   |   ~5 207k |       ~342k ✓ |      ~44k ✓ | ~67k ✓ |
| 0 9 * * 1-5  |   ~5 397k |       ~251k ✓ |      ~54k ✓ | ~56k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    | 103 ns / 118 ns | 9 462 ns / 14 833 ns |   24 766 ns / 60 750 ns | 14 358 ns / 40 333 ns |
| 0 0 1 * *    | 152 ns / 162 ns |  3 079 ns / 3 707 ns |   49 353 ns / 87 000 ns | 13 224 ns / 34 750 ns |
| 0 12 31 * *  | 172 ns / 286 ns |  2 960 ns / 3 120 ns | 126 935 ns / 229 334 ns | 15 057 ns / 21 500 ns |
| */15 * * * * | 168 ns / 180 ns |  5 587 ns / 5 985 ns |   13 287 ns / 16 667 ns | 13 534 ns / 29 333 ns |
| 0 9 * * *    | 145 ns / 212 ns |  3 674 ns / 3 890 ns |   18 425 ns / 25 083 ns | 13 631 ns / 22 416 ns |
| 0 9 15 * 1   | 192 ns / 205 ns |  2 924 ns / 3 177 ns |   22 671 ns / 31 417 ns | 14 878 ns / 33 708 ns |
| 0 9 * * 1-5  | 185 ns / 229 ns |  3 977 ns / 4 223 ns |   18 374 ns / 27 250 ns | 17 914 ns / 37 459 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   | cron-fast | cron-schedule | cron-parser | croner |
| ----------- | --------: | ------------: | ----------: | -----: |
| * * * * *   |     ~142k |         ~4k ✓ |       ~2k ✓ |  ~2k ✓ |
| 0 9 * * 1-5 |      ~80k |         ~6k ✓ |       ~1k ✓ |  ~1k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |             cron-fast |           cron-schedule |                 cron-parser |                      croner |
| ----------- | --------------------: | ----------------------: | --------------------------: | --------------------------: |
| * * * * *   |   7 033 ns / 7 282 ns | 255 098 ns / 319 792 ns |     499 801 ns / 620 833 ns |     533 023 ns / 663 041 ns |
| 0 9 * * 1-5 | 12 435 ns / 16 042 ns | 172 342 ns / 239 000 ns | 1 835 979 ns / 2 592 334 ns | 1 240 665 ns / 1 361 166 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser | croner |
| ------------ | --------: | ------------: | ----------: | -----: |
| * * * * *    |   ~9 301k |       ~138k ✓ |      ~48k ✓ | ~75k ✓ |
| 0 0 1 * *    |   ~6 545k |       ~254k ✓ |       ~9k ✓ | ~66k ✓ |
| 0 12 31 * *  |   ~6 221k |       ~231k ✓ |       ~8k ✓ | ~61k ✓ |
| */15 * * * * |   ~5 577k |       ~173k ✓ |      ~50k ✓ | ~68k ✓ |
| 0 9 * * *    |   ~7 022k |       ~200k ✓ |      ~58k ✓ | ~67k ✓ |
| 0 9 15 * 1   |   ~6 330k |       ~250k ✓ |      ~77k ✓ | ~65k ✓ |
| 0 9 * * 1-5  |   ~5 544k |       ~200k ✓ |      ~63k ✓ | ~58k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |       cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | ------------------: | ----------------------: | --------------------: |
| * * * * *    | 108 ns / 124 ns | 7 235 ns / 7 725 ns |   21 040 ns / 26 084 ns | 13 408 ns / 14 500 ns |
| 0 0 1 * *    | 153 ns / 192 ns | 3 941 ns / 4 222 ns | 108 758 ns / 210 750 ns | 15 243 ns / 19 125 ns |
| 0 12 31 * *  | 161 ns / 176 ns | 4 328 ns / 4 654 ns | 122 116 ns / 247 916 ns | 16 282 ns / 38 000 ns |
| */15 * * * * | 179 ns / 320 ns | 5 788 ns / 6 093 ns |   20 104 ns / 44 875 ns | 14 802 ns / 21 709 ns |
| 0 9 * * *    | 142 ns / 157 ns | 4 999 ns / 5 174 ns |   17 125 ns / 27 750 ns | 15 026 ns / 27 584 ns |
| 0 9 15 * 1   | 158 ns / 256 ns | 3 994 ns / 4 168 ns |   13 015 ns / 18 250 ns | 15 456 ns / 26 459 ns |
| 0 9 * * 1-5  | 180 ns / 201 ns | 5 005 ns / 5 479 ns |   15 793 ns / 19 542 ns | 17 379 ns / 23 458 ns |

### Validation - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~25 776k |       ~216k ✓ |      ~61k ✓ | ~101k ✓ |     ~1 626k ✓ |
| 0 0 1 * *    |  ~24 144k |       ~710k ✓ |     ~172k ✓ | ~111k ✓ |     ~1 654k ✓ |
| 0 12 31 * *  |  ~21 570k |       ~710k ✓ |     ~162k ✓ | ~103k ✓ |     ~1 751k ✓ |
| */15 * * * * |  ~15 133k |       ~329k ✓ |      ~91k ✓ | ~112k ✓ |     ~1 500k ✓ |
| 0 9 * * *    |  ~24 425k |       ~457k ✓ |     ~120k ✓ | ~114k ✓ |     ~1 667k ✓ |
| 0 9 15 * 1   |  ~21 213k |       ~726k ✓ |     ~162k ✓ |  ~98k ✓ |     ~1 236k ✓ |
| 0 9 * * 1-5  |  ~12 134k |       ~427k ✓ |     ~119k ✓ |  ~93k ✓ |     ~1 557k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |      cron-fast |       cron-schedule |           cron-parser |                croner |     cron-validate |
| ------------ | -------------: | ------------------: | --------------------: | --------------------: | ----------------: |
| * * * * *    |  39 ns / 97 ns | 4 622 ns / 4 890 ns | 16 280 ns / 19 750 ns |  9 918 ns / 18 500 ns | 615 ns / 1 141 ns |
| 0 0 1 * *    |  41 ns / 53 ns | 1 408 ns / 1 524 ns |   5 829 ns / 6 168 ns |   8 994 ns / 9 655 ns |   605 ns / 809 ns |
| 0 12 31 * *  |  46 ns / 65 ns | 1 409 ns / 1 470 ns |   6 158 ns / 7 484 ns |  9 737 ns / 10 268 ns |   571 ns / 623 ns |
| */15 * * * * |  66 ns / 83 ns | 3 043 ns / 3 639 ns | 10 946 ns / 12 208 ns |   8 898 ns / 9 623 ns |   667 ns / 757 ns |
| 0 9 * * *    |  41 ns / 51 ns | 2 188 ns / 2 310 ns |   8 302 ns / 8 857 ns |   8 796 ns / 9 176 ns |   600 ns / 818 ns |
| 0 9 15 * 1   |  47 ns / 59 ns | 1 377 ns / 3 351 ns |  6 158 ns / 14 575 ns | 10 194 ns / 19 000 ns | 809 ns / 2 632 ns |
| 0 9 * * 1-5  | 82 ns / 252 ns | 2 340 ns / 2 638 ns |   8 379 ns / 9 302 ns | 10 801 ns / 14 875 ns |   642 ns / 678 ns |

### Parsing - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~28 385k |       ~212k ✓ |      ~61k ✓ | ~115k ✓ |     ~1 599k ✓ |
| 0 0 1 * *    |  ~24 890k |       ~704k ✓ |     ~172k ✓ | ~104k ✓ |     ~1 681k ✓ |
| 0 12 31 * *  |  ~21 991k |       ~706k ✓ |     ~156k ✓ | ~108k ✓ |     ~1 618k ✓ |
| */15 * * * * |  ~10 119k |       ~114k ✓ |      ~27k ✓ |  ~27k ✓ |     ~1 010k ✓ |
| 0 9 * * *    |  ~21 836k |       ~189k ✓ |      ~45k ✓ |  ~73k ✓ |       ~850k ✓ |
| 0 9 15 * 1   |  ~15 293k |       ~162k ✓ |     ~115k ✓ |  ~35k ✓ |       ~838k ✓ |
| 0 9 * * 1-5  |   ~4 036k |       ~407k ✓ |      ~55k ✓ |  ~64k ✓ |     ~1 513k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |         cron-fast |        cron-schedule |           cron-parser |                croner |       cron-validate |
| ------------ | ----------------: | -------------------: | --------------------: | --------------------: | ------------------: |
| * * * * *    |     35 ns / 45 ns |  4 720 ns / 5 064 ns | 16 312 ns / 23 583 ns |   8 681 ns / 9 103 ns |     625 ns / 737 ns |
| 0 0 1 * *    |     40 ns / 51 ns |  1 420 ns / 1 694 ns |   5 820 ns / 7 175 ns |  9 613 ns / 11 474 ns |     595 ns / 649 ns |
| 0 12 31 * *  |     45 ns / 57 ns |  1 416 ns / 1 472 ns |   6 403 ns / 8 093 ns |   9 240 ns / 9 989 ns |     618 ns / 790 ns |
| */15 * * * * |  99 ns / 1 024 ns | 8 805 ns / 23 770 ns | 36 527 ns / 65 250 ns | 37 434 ns / 88 125 ns |   991 ns / 7 017 ns |
| 0 9 * * *    |    46 ns / 143 ns | 5 303 ns / 15 464 ns | 22 011 ns / 51 595 ns | 13 617 ns / 19 583 ns | 1 176 ns / 9 651 ns |
| 0 9 15 * 1   |    65 ns / 574 ns | 6 184 ns / 25 480 ns |  8 671 ns / 12 612 ns | 28 902 ns / 39 167 ns | 1 193 ns / 4 383 ns |
| 0 9 * * 1-5  | 248 ns / 3 847 ns |  2 457 ns / 3 255 ns | 18 166 ns / 34 841 ns | 15 729 ns / 23 792 ns |     661 ns / 890 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case | cron-fast | cron-schedule | cron-parser | croner | cron-validate |
| --------- | --------: | ------------: | ----------: | -----: | ------------: |
| varied    |  ~22 242k |       ~587k ✓ |     ~157k ✓ | ~97k ✓ |     ~1 374k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case |     cron-fast |       cron-schedule |         cron-parser |                croner |   cron-validate |
| --------- | ------------: | ------------------: | ------------------: | --------------------: | --------------: |
| varied    | 45 ns / 58 ns | 1 702 ns / 1 919 ns | 6 370 ns / 6 841 ns | 10 353 ns / 19 916 ns | 728 ns / 892 ns |
