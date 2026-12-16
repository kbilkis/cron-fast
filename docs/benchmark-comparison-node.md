# Benchmark

> Tested with node v24.19.0, cron-fast v3.17.0, croner v11.1.0, cron-parser v5.10.7, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by vitest bench (tinybench).

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~6 428k     | baseline      |
| cron-schedule | ~235k       | 27.4x faster  |
| cron-parser   | ~39k        | 163.9x faster |
| croner        | ~64k        | 100.6x faster |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~122k       | baseline      |
| cron-schedule | ~5k         | 25.9x faster  |
| cron-parser   | ~1k         | 100.0x faster |
| croner        | ~2k         | 74.8x faster  |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~5 938k     | baseline      |
| cron-schedule | ~181k       | 32.8x faster  |
| cron-parser   | ~42k        | 142.4x faster |
| croner        | ~67k        | 88.1x faster  |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 268k    | baseline      |
| cron-schedule | ~432k       | 42.3x faster  |
| cron-parser   | ~102k       | 178.5x faster |
| croner        | ~95k        | 191.8x faster |
| cron-validate | ~656k       | 27.8x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~19 791k    | baseline      |
| cron-schedule | ~490k       | 40.4x faster  |
| cron-parser   | ~128k       | 154.1x faster |
| croner        | ~98k        | 202.0x faster |
| cron-validate | ~618k       | 32.0x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 586k    | baseline      |
| cron-schedule | ~433k       | 42.9x faster  |
| cron-parser   | ~103k       | 180.5x faster |
| croner        | ~96k        | 194.5x faster |
| cron-validate | ~653k       | 28.5x faster  |

Run benchmarks yourself: `pnpm bench`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    |     cron-fast | cron-schedule |  cron-parser |       croner |
| ------------ | ------------: | ------------: | -----------: | -----------: |
| * * * * *    | ~9 821k ±0.2% | ~114k ±0.4% ✓ | ~41k ±0.2% ✓ | ~71k ±0.3% ✓ |
| 0 0 1 * *    | ~6 354k ±0.3% | ~305k ±1.1% ✓ | ~20k ±0.3% ✓ | ~70k ±0.2% ✓ |
| 0 12 31 * *  | ~6 106k ±0.3% | ~286k ±0.8% ✓ |  ~8k ±0.6% ✓ | ~59k ±0.4% ✓ |
| */15 * * * * | ~5 859k ±0.3% | ~153k ±0.5% ✓ | ~63k ±1.0% ✓ | ~63k ±0.5% ✓ |
| 0 9 * * *    | ~6 623k ±0.4% | ~240k ±0.6% ✓ | ~50k ±0.7% ✓ | ~71k ±1.4% ✓ |
| 0 9 15 * 1   | ~5 046k ±1.0% | ~321k ±0.8% ✓ | ~42k ±0.8% ✓ | ~59k ±0.4% ✓ |
| 0 9 * * 1-5  | ~5 186k ±1.3% | ~225k ±0.8% ✓ | ~51k ±0.7% ✓ | ~54k ±0.7% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    | 108 ns / 125 ns | 9 094 ns / 12 667 ns |   24 407 ns / 30 583 ns | 14 386 ns / 18 042 ns |
| 0 0 1 * *    | 165 ns / 209 ns |  3 494 ns / 4 292 ns |   50 339 ns / 60 862 ns | 14 409 ns / 17 083 ns |
| 0 12 31 * *  | 170 ns / 250 ns |  3 749 ns / 6 625 ns | 135 028 ns / 319 054 ns | 17 628 ns / 33 375 ns |
| */15 * * * * | 177 ns / 250 ns | 6 759 ns / 10 542 ns |   17 799 ns / 75 965 ns | 16 760 ns / 46 652 ns |
| 0 9 * * *    | 159 ns / 208 ns |  4 348 ns / 7 416 ns |   20 768 ns / 37 646 ns | 14 492 ns / 18 625 ns |
| 0 9 15 * 1   | 206 ns / 250 ns |  3 276 ns / 5 875 ns |   24 818 ns / 43 419 ns | 17 307 ns / 27 542 ns |
| 0 9 * * 1-5  | 216 ns / 292 ns |  4 744 ns / 8 375 ns |   20 733 ns / 55 987 ns | 19 822 ns / 58 460 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   |   cron-fast | cron-schedule | cron-parser |      croner |
| ----------- | ----------: | ------------: | ----------: | ----------: |
| * * * * *   | ~155k ±1.5% |   ~3k ±1.0% ✓ | ~2k ±2.1% ✓ | ~2k ±0.2% ✓ |
| 0 9 * * 1-5 |  ~88k ±0.3% |   ~6k ±0.5% ✓ | ~1k ±0.4% ✓ | ~1k ±0.3% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |             cron-fast |           cron-schedule |                 cron-parser |                      croner |
| ----------- | --------------------: | ----------------------: | --------------------------: | --------------------------: |
| * * * * *   |  6 918 ns / 10 958 ns | 296 126 ns / 533 033 ns |   563 570 ns / 1 634 503 ns |     404 072 ns / 510 127 ns |
| 0 9 * * 1-5 | 11 521 ns / 15 250 ns | 170 038 ns / 314 615 ns | 1 764 972 ns / 2 025 342 ns | 1 286 429 ns / 1 467 003 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    |     cron-fast | cron-schedule |  cron-parser |       croner |
| ------------ | ------------: | ------------: | -----------: | -----------: |
| * * * * *    | ~7 626k ±2.0% | ~102k ±0.9% ✓ | ~43k ±2.9% ✓ | ~74k ±0.4% ✓ |
| 0 0 1 * *    | ~5 840k ±0.4% | ~215k ±0.7% ✓ |  ~9k ±0.6% ✓ | ~66k ±0.3% ✓ |
| 0 12 31 * *  | ~5 840k ±0.4% | ~210k ±0.5% ✓ |  ~8k ±0.5% ✓ | ~63k ±0.4% ✓ |
| */15 * * * * | ~5 245k ±0.5% | ~153k ±0.6% ✓ | ~49k ±0.4% ✓ | ~73k ±0.4% ✓ |
| 0 9 * * *    | ~6 057k ±1.0% | ~183k ±0.6% ✓ | ~54k ±0.4% ✓ | ~69k ±0.4% ✓ |
| 0 9 15 * 1   | ~5 798k ±0.3% | ~228k ±0.6% ✓ | ~71k ±0.4% ✓ | ~68k ±1.7% ✓ |
| 0 9 * * 1-5  | ~5 163k ±0.2% | ~177k ±0.6% ✓ | ~58k ±0.3% ✓ | ~59k ±0.3% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |         cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | --------------------: | ----------------------: | --------------------: |
| * * * * *    | 143 ns / 209 ns | 10 703 ns / 30 584 ns |   27 233 ns / 80 744 ns | 14 091 ns / 26 250 ns |
| 0 0 1 * *    | 180 ns / 250 ns |   4 880 ns / 7 709 ns | 110 466 ns / 206 583 ns | 15 589 ns / 23 708 ns |
| 0 12 31 * *  | 178 ns / 250 ns |   4 924 ns / 6 791 ns | 122 842 ns / 237 567 ns | 16 168 ns / 23 042 ns |
| */15 * * * * | 200 ns / 291 ns |  6 797 ns / 10 750 ns |   20 662 ns / 26 542 ns | 14 121 ns / 18 660 ns |
| 0 9 * * *    | 178 ns / 250 ns |   5 630 ns / 8 208 ns |   19 026 ns / 31 600 ns | 15 005 ns / 25 380 ns |
| 0 9 15 * 1   | 179 ns / 250 ns |   4 574 ns / 7 125 ns |   14 533 ns / 19 372 ns | 15 873 ns / 41 333 ns |
| 0 9 * * 1-5  | 200 ns / 291 ns |   5 870 ns / 8 333 ns |   17 531 ns / 23 792 ns | 17 480 ns / 26 500 ns |

### Validation - Throughput (ops/sec)

| Test Case    |      cron-fast | cron-schedule |   cron-parser |        croner | cron-validate |
| ------------ | -------------: | ------------: | ------------: | ------------: | ------------: |
| * * * * *    | ~23 475k ±0.2% | ~168k ±1.0% ✓ |  ~53k ±0.7% ✓ | ~101k ±0.4% ✓ | ~632k ±0.2% ✓ |
| 0 0 1 * *    | ~21 302k ±0.7% | ~575k ±1.2% ✓ | ~127k ±0.4% ✓ |  ~96k ±0.5% ✓ | ~690k ±0.2% ✓ |
| 0 12 31 * *  | ~19 700k ±0.5% | ~576k ±1.1% ✓ | ~126k ±0.3% ✓ |  ~93k ±1.4% ✓ | ~661k ±0.4% ✓ |
| */15 * * * * | ~13 294k ±1.2% | ~275k ±0.7% ✓ |  ~75k ±0.3% ✓ |  ~95k ±0.3% ✓ | ~697k ±0.3% ✓ |
| 0 9 * * *    | ~19 865k ±0.4% | ~380k ±0.8% ✓ |  ~95k ±0.3% ✓ |  ~96k ±0.9% ✓ | ~634k ±0.3% ✓ |
| 0 9 15 * 1   | ~18 444k ±0.4% | ~673k ±1.3% ✓ | ~142k ±0.3% ✓ |  ~97k ±0.4% ✓ | ~644k ±0.3% ✓ |
| 0 9 * * 1-5  | ~11 794k ±0.3% | ~373k ±0.9% ✓ |  ~97k ±0.4% ✓ |  ~88k ±0.3% ✓ | ~637k ±0.2% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |      cron-fast |        cron-schedule |           cron-parser |                croner |       cron-validate |
| ------------ | -------------: | -------------------: | --------------------: | --------------------: | ------------------: |
| * * * * *    |  44 ns / 84 ns | 6 603 ns / 18 125 ns | 19 754 ns / 50 899 ns | 10 213 ns / 14 417 ns | 1 615 ns / 2 042 ns |
| 0 0 1 * *    |  56 ns / 84 ns |  1 887 ns / 2 916 ns |  8 149 ns / 10 542 ns | 10 752 ns / 15 834 ns | 1 471 ns / 1 875 ns |
| 0 12 31 * *  |  60 ns / 84 ns |  1 899 ns / 4 583 ns |  8 140 ns / 10 500 ns | 11 469 ns / 27 666 ns | 1 567 ns / 2 625 ns |
| */15 * * * * | 81 ns / 125 ns |  3 810 ns / 6 500 ns | 13 560 ns / 20 250 ns | 10 816 ns / 16 000 ns | 1 482 ns / 1 959 ns |
| 0 9 * * *    |  58 ns / 84 ns |  2 782 ns / 5 291 ns | 10 642 ns / 14 431 ns | 10 952 ns / 19 497 ns | 1 621 ns / 2 416 ns |
| 0 9 15 * 1   |  64 ns / 84 ns |  1 658 ns / 3 333 ns |   7 187 ns / 9 584 ns | 10 672 ns / 14 541 ns | 1 587 ns / 2 208 ns |
| 0 9 * * 1-5  | 88 ns / 125 ns |  2 850 ns / 5 375 ns | 10 546 ns / 15 250 ns | 11 585 ns / 15 167 ns | 1 609 ns / 2 333 ns |

### Parsing - Throughput (ops/sec)

| Test Case    |      cron-fast | cron-schedule |   cron-parser |        croner | cron-validate |
| ------------ | -------------: | ------------: | ------------: | ------------: | ------------: |
| * * * * *    | ~23 314k ±0.3% | ~182k ±0.5% ✓ |  ~53k ±0.4% ✓ | ~102k ±0.3% ✓ | ~631k ±0.2% ✓ |
| 0 0 1 * *    | ~21 574k ±0.5% | ~582k ±1.9% ✓ | ~127k ±0.3% ✓ |  ~95k ±0.4% ✓ | ~678k ±0.3% ✓ |
| 0 12 31 * *  | ~20 155k ±0.5% | ~572k ±1.1% ✓ | ~129k ±0.3% ✓ |  ~95k ±0.4% ✓ | ~670k ±0.2% ✓ |
| */15 * * * * | ~13 545k ±0.7% | ~276k ±0.7% ✓ |  ~75k ±0.3% ✓ |  ~97k ±0.3% ✓ | ~667k ±0.3% ✓ |
| 0 9 * * *    | ~21 147k ±0.6% | ~374k ±1.1% ✓ |  ~96k ±0.2% ✓ |  ~97k ±0.3% ✓ | ~631k ±0.3% ✓ |
| 0 9 15 * 1   | ~18 458k ±0.4% | ~668k ±1.4% ✓ | ~143k ±0.3% ✓ |  ~96k ±0.3% ✓ | ~652k ±0.2% ✓ |
| 0 9 * * 1-5  | ~11 911k ±0.3% | ~377k ±0.8% ✓ |  ~98k ±0.4% ✓ |  ~86k ±0.4% ✓ | ~641k ±0.3% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |      cron-fast |       cron-schedule |           cron-parser |                croner |       cron-validate |
| ------------ | -------------: | ------------------: | --------------------: | --------------------: | ------------------: |
| * * * * *    |  45 ns / 84 ns | 5 725 ns / 8 875 ns | 19 265 ns / 35 705 ns | 10 157 ns / 14 708 ns | 1 612 ns / 2 041 ns |
| 0 0 1 * *    |  53 ns / 84 ns | 1 883 ns / 3 334 ns |  8 101 ns / 11 083 ns | 10 745 ns / 17 500 ns | 1 507 ns / 1 917 ns |
| 0 12 31 * *  |  58 ns / 84 ns | 1 894 ns / 2 750 ns |  7 900 ns / 10 926 ns | 10 832 ns / 14 542 ns | 1 525 ns / 2 083 ns |
| */15 * * * * | 81 ns / 125 ns | 3 821 ns / 7 167 ns | 13 471 ns / 19 333 ns | 10 650 ns / 16 667 ns | 1 559 ns / 2 375 ns |
| 0 9 * * *    |  55 ns / 84 ns | 2 877 ns / 5 875 ns | 10 563 ns / 15 250 ns | 10 607 ns / 15 000 ns | 1 618 ns / 2 084 ns |
| 0 9 15 * 1   |  64 ns / 84 ns | 1 648 ns / 2 416 ns |   7 116 ns / 9 834 ns | 10 727 ns / 16 333 ns | 1 560 ns / 2 125 ns |
| 0 9 * * 1-5  | 88 ns / 125 ns | 2 797 ns / 3 959 ns | 10 555 ns / 14 625 ns | 11 944 ns / 18 573 ns | 1 593 ns / 2 416 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case                  |      cron-fast | cron-schedule |   cron-parser |       croner | cron-validate |
| -------------------------- | -------------: | ------------: | ------------: | -----------: | ------------: |
| varied inputs (anti-cache) | ~19 791k ±0.4% | ~490k ±0.9% ✓ | ~128k ±0.2% ✓ | ~98k ±0.3% ✓ | ~618k ±0.2% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case                  |     cron-fast |       cron-schedule |          cron-parser |                croner |       cron-validate |
| -------------------------- | ------------: | ------------------: | -------------------: | --------------------: | ------------------: |
| varied inputs (anti-cache) | 59 ns / 84 ns | 2 167 ns / 2 833 ns | 7 888 ns / 10 792 ns | 10 404 ns / 13 000 ns | 1 646 ns / 2 209 ns |
