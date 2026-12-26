# Benchmark

> Tested with node v24.19.0, cron-fast v3.18.0, croner v11.2.1, cron-parser v5.12.0, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by vitest bench (tinybench).

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~8 126k     | baseline      |
| cron-schedule | ~235k       | 34.6x faster  |
| cron-parser   | ~39k        | 209.8x faster |
| croner        | ~68k        | 119.6x faster |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~159k       | baseline      |
| cron-schedule | ~5k         | 33.3x faster  |
| cron-parser   | ~1k         | 122.8x faster |
| croner        | ~2k         | 76.0x faster  |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~7 309k     | baseline      |
| cron-schedule | ~185k       | 39.4x faster  |
| cron-parser   | ~44k        | 166.6x faster |
| croner        | ~70k        | 104.1x faster |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 219k    | baseline      |
| cron-schedule | ~428k       | 42.6x faster  |
| cron-parser   | ~98k        | 186.5x faster |
| croner        | ~96k        | 190.2x faster |
| cron-validate | ~656k       | 27.8x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~19 385k    | baseline      |
| cron-schedule | ~466k       | 41.6x faster  |
| cron-parser   | ~120k       | 161.6x faster |
| croner        | ~96k        | 201.6x faster |
| cron-validate | ~620k       | 31.2x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 273k    | baseline      |
| cron-schedule | ~432k       | 42.3x faster  |
| cron-parser   | ~98k        | 186.2x faster |
| croner        | ~95k        | 192.2x faster |
| cron-validate | ~657k       | 27.8x faster  |

Run benchmarks yourself: `pnpm bench`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    |      cron-fast | cron-schedule |  cron-parser |       croner |
| ------------ | -------------: | ------------: | -----------: | -----------: |
| * * * * *    | ~11 198k ±0.5% | ~112k ±0.5% ✓ | ~40k ±0.3% ✓ | ~71k ±0.4% ✓ |
| 0 0 1 * *    |  ~7 445k ±0.2% | ~309k ±0.7% ✓ | ~19k ±0.5% ✓ | ~71k ±0.3% ✓ |
| 0 12 31 * *  |  ~7 354k ±0.2% | ~294k ±0.8% ✓ |  ~8k ±0.5% ✓ | ~60k ±0.7% ✓ |
| */15 * * * * |  ~7 806k ±0.3% | ~154k ±0.6% ✓ | ~65k ±0.3% ✓ | ~68k ±0.4% ✓ |
| 0 9 * * *    | ~10 483k ±0.4% | ~236k ±0.8% ✓ | ~48k ±1.1% ✓ | ~73k ±0.3% ✓ |
| 0 9 15 * 1   |  ~6 548k ±0.3% | ~313k ±0.7% ✓ | ~41k ±0.8% ✓ | ~68k ±0.5% ✓ |
| 0 9 * * 1-5  |  ~6 046k ±0.1% | ~227k ±0.7% ✓ | ~50k ±0.3% ✓ | ~64k ±0.4% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    |  96 ns / 125 ns | 9 290 ns / 14 375 ns |   25 369 ns / 44 909 ns | 14 564 ns / 23 125 ns |
| 0 0 1 * *    | 140 ns / 167 ns |  3 376 ns / 4 542 ns |  52 951 ns / 106 970 ns | 14 412 ns / 20 250 ns |
| 0 12 31 * *  | 142 ns / 167 ns |  3 600 ns / 6 792 ns | 128 529 ns / 270 800 ns | 17 294 ns / 36 244 ns |
| */15 * * * * | 133 ns / 167 ns | 6 748 ns / 10 666 ns |   15 771 ns / 25 625 ns | 15 308 ns / 28 615 ns |
| 0 9 * * *    | 103 ns / 125 ns |  4 526 ns / 8 458 ns |   21 940 ns / 52 818 ns | 14 036 ns / 18 416 ns |
| 0 9 15 * 1   | 160 ns / 208 ns |  3 377 ns / 6 542 ns |   25 639 ns / 57 457 ns | 15 294 ns / 28 583 ns |
| 0 9 * * 1-5  | 169 ns / 209 ns |  4 616 ns / 8 041 ns |   20 491 ns / 37 167 ns | 16 114 ns / 30 643 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   |   cron-fast | cron-schedule | cron-parser |      croner |
| ----------- | ----------: | ------------: | ----------: | ----------: |
| * * * * *   | ~207k ±0.2% |   ~4k ±0.3% ✓ | ~2k ±0.4% ✓ | ~3k ±0.4% ✓ |
| 0 9 * * 1-5 | ~110k ±0.3% |   ~6k ±0.3% ✓ | ~1k ±0.4% ✓ | ~1k ±0.4% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |            cron-fast |           cron-schedule |                 cron-parser |                  croner |
| ----------- | -------------------: | ----------------------: | --------------------------: | ----------------------: |
| * * * * *   |  4 926 ns / 7 000 ns | 280 474 ns / 413 261 ns |     503 078 ns / 687 246 ns | 366 910 ns / 505 093 ns |
| 0 9 * * 1-5 | 9 286 ns / 13 167 ns | 169 518 ns / 259 680 ns | 1 726 182 ns / 1 994 204 ns | 700 574 ns / 886 390 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    |     cron-fast | cron-schedule |  cron-parser |       croner |
| ------------ | ------------: | ------------: | -----------: | -----------: |
| * * * * *    | ~9 461k ±0.4% | ~109k ±0.5% ✓ | ~42k ±0.3% ✓ | ~75k ±0.4% ✓ |
| 0 0 1 * *    | ~7 079k ±0.2% | ~222k ±0.6% ✓ | ~19k ±0.4% ✓ | ~67k ±0.4% ✓ |
| 0 12 31 * *  | ~6 924k ±1.6% | ~204k ±0.5% ✓ | ~17k ±0.5% ✓ | ~65k ±0.5% ✓ |
| */15 * * * * | ~6 786k ±0.3% | ~155k ±0.5% ✓ | ~48k ±0.3% ✓ | ~74k ±0.4% ✓ |
| 0 9 * * *    | ~8 517k ±0.4% | ~187k ±0.6% ✓ | ~55k ±0.2% ✓ | ~74k ±0.3% ✓ |
| 0 9 15 * 1   | ~6 802k ±0.4% | ~237k ±0.6% ✓ | ~70k ±0.3% ✓ | ~72k ±0.3% ✓ |
| 0 9 * * 1-5  | ~5 596k ±0.1% | ~184k ±0.5% ✓ | ~57k ±0.3% ✓ | ~64k ±0.4% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |            cron-parser |                croner |
| ------------ | --------------: | -------------------: | ---------------------: | --------------------: |
| * * * * *    | 114 ns / 125 ns | 9 600 ns / 14 042 ns |  24 218 ns / 44 292 ns | 13 709 ns / 20 024 ns |
| 0 0 1 * *    | 148 ns / 167 ns |  4 670 ns / 7 750 ns | 54 339 ns / 100 076 ns | 15 436 ns / 25 724 ns |
| 0 12 31 * *  | 153 ns / 208 ns |  5 117 ns / 8 542 ns | 60 179 ns / 124 062 ns | 15 869 ns / 25 292 ns |
| */15 * * * * | 156 ns / 208 ns | 6 673 ns / 10 417 ns |  21 296 ns / 34 643 ns | 13 869 ns / 21 417 ns |
| 0 9 * * *    | 125 ns / 167 ns |  5 525 ns / 6 334 ns |  18 505 ns / 23 526 ns | 13 703 ns / 16 135 ns |
| 0 9 15 * 1   | 154 ns / 167 ns |  4 342 ns / 4 917 ns |  14 626 ns / 17 167 ns | 14 137 ns / 17 333 ns |
| 0 9 * * 1-5  | 185 ns / 291 ns |  5 620 ns / 8 333 ns |  17 842 ns / 25 980 ns | 16 182 ns / 30 375 ns |

### Validation - Throughput (ops/sec)

| Test Case    |      cron-fast | cron-schedule |   cron-parser |        croner | cron-validate |
| ------------ | -------------: | ------------: | ------------: | ------------: | ------------: |
| * * * * *    | ~22 874k ±0.4% | ~174k ±0.6% ✓ |  ~53k ±0.3% ✓ | ~100k ±0.6% ✓ | ~631k ±0.3% ✓ |
| 0 0 1 * *    | ~21 388k ±0.8% | ~573k ±1.1% ✓ | ~122k ±0.3% ✓ |  ~99k ±0.4% ✓ | ~689k ±0.3% ✓ |
| 0 12 31 * *  | ~19 412k ±0.5% | ~569k ±1.1% ✓ | ~119k ±0.3% ✓ |  ~96k ±0.4% ✓ | ~669k ±0.2% ✓ |
| */15 * * * * | ~13 582k ±0.1% | ~268k ±0.7% ✓ |  ~73k ±0.3% ✓ |  ~97k ±0.4% ✓ | ~704k ±0.3% ✓ |
| 0 9 * * *    | ~20 662k ±0.5% | ~367k ±0.9% ✓ |  ~91k ±0.7% ✓ |  ~98k ±0.3% ✓ | ~642k ±0.4% ✓ |
| 0 9 15 * 1   | ~18 092k ±0.4% | ~680k ±1.3% ✓ | ~132k ±0.3% ✓ |  ~95k ±0.3% ✓ | ~648k ±0.3% ✓ |
| 0 9 * * 1-5  | ~11 521k ±0.3% | ~366k ±0.9% ✓ |  ~94k ±0.4% ✓ |  ~85k ±0.4% ✓ | ~606k ±0.1% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |      cron-fast |        cron-schedule |           cron-parser |                croner |       cron-validate |
| ------------ | -------------: | -------------------: | --------------------: | --------------------: | ------------------: |
| * * * * *    |  48 ns / 84 ns | 6 080 ns / 10 417 ns | 19 386 ns / 32 681 ns | 10 521 ns / 23 125 ns | 1 630 ns / 2 292 ns |
| 0 0 1 * *    |  55 ns / 84 ns |  1 905 ns / 4 500 ns |  8 421 ns / 11 459 ns | 10 473 ns / 14 917 ns | 1 491 ns / 2 125 ns |
| 0 12 31 * *  |  61 ns / 84 ns |  1 922 ns / 4 458 ns |  8 545 ns / 11 875 ns | 10 705 ns / 15 953 ns | 1 528 ns / 2 084 ns |
| */15 * * * * | 80 ns / 125 ns |  3 963 ns / 7 125 ns | 14 073 ns / 23 416 ns | 10 643 ns / 16 268 ns | 1 461 ns / 2 042 ns |
| 0 9 * * *    |  56 ns / 84 ns |  2 919 ns / 5 750 ns | 11 329 ns / 20 667 ns | 10 497 ns / 14 805 ns | 1 600 ns / 2 208 ns |
| 0 9 15 * 1   |  65 ns / 84 ns |  1 634 ns / 4 250 ns |  7 742 ns / 11 042 ns | 10 831 ns / 15 250 ns | 1 585 ns / 2 083 ns |
| 0 9 * * 1-5  | 91 ns / 125 ns |  2 941 ns / 6 250 ns | 10 935 ns / 18 791 ns | 12 172 ns / 19 125 ns | 1 680 ns / 2 333 ns |

### Parsing - Throughput (ops/sec)

| Test Case    |      cron-fast | cron-schedule |   cron-parser |        croner | cron-validate |
| ------------ | -------------: | ------------: | ------------: | ------------: | ------------: |
| * * * * *    | ~23 029k ±0.4% | ~179k ±0.6% ✓ |  ~53k ±0.5% ✓ | ~100k ±0.4% ✓ | ~624k ±0.5% ✓ |
| 0 0 1 * *    | ~21 300k ±0.5% | ~575k ±1.2% ✓ | ~121k ±0.3% ✓ |  ~96k ±0.4% ✓ | ~678k ±0.3% ✓ |
| 0 12 31 * *  | ~19 650k ±0.5% | ~566k ±1.2% ✓ | ~117k ±0.5% ✓ |  ~96k ±0.4% ✓ | ~688k ±0.3% ✓ |
| */15 * * * * | ~13 711k ±0.1% | ~271k ±0.7% ✓ |  ~73k ±0.4% ✓ |  ~97k ±0.4% ✓ | ~695k ±0.2% ✓ |
| 0 9 * * *    | ~20 864k ±0.6% | ~378k ±0.9% ✓ |  ~92k ±0.5% ✓ |  ~97k ±0.4% ✓ | ~635k ±0.3% ✓ |
| 0 9 15 * 1   | ~17 701k ±0.5% | ~680k ±1.3% ✓ | ~134k ±0.3% ✓ |  ~95k ±0.3% ✓ | ~650k ±0.2% ✓ |
| 0 9 * * 1-5  | ~11 654k ±0.3% | ~375k ±0.9% ✓ |  ~97k ±0.3% ✓ |  ~85k ±0.5% ✓ | ~630k ±0.5% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |      cron-fast |        cron-schedule |           cron-parser |                croner |       cron-validate |
| ------------ | -------------: | -------------------: | --------------------: | --------------------: | ------------------: |
| * * * * *    |  47 ns / 84 ns | 5 921 ns / 10 250 ns | 19 286 ns / 32 375 ns | 10 320 ns / 16 000 ns | 1 647 ns / 2 125 ns |
| 0 0 1 * *    |  54 ns / 84 ns |  1 905 ns / 4 458 ns |  8 437 ns / 12 042 ns | 10 789 ns / 18 666 ns | 1 509 ns / 2 000 ns |
| 0 12 31 * *  |  60 ns / 84 ns |  1 955 ns / 5 042 ns |  8 834 ns / 14 459 ns | 10 785 ns / 17 658 ns | 1 498 ns / 2 250 ns |
| */15 * * * * |  79 ns / 84 ns |  3 895 ns / 6 708 ns | 14 121 ns / 25 167 ns | 10 713 ns / 17 542 ns | 1 472 ns / 2 167 ns |
| 0 9 * * *    |  56 ns / 84 ns |  2 819 ns / 5 709 ns | 11 093 ns / 14 709 ns | 10 720 ns / 19 250 ns | 1 605 ns / 2 042 ns |
| 0 9 15 * 1   |  67 ns / 84 ns |  1 618 ns / 3 750 ns |  7 595 ns / 10 250 ns | 10 844 ns / 15 875 ns | 1 567 ns / 2 000 ns |
| 0 9 * * 1-5  | 91 ns / 125 ns |  2 860 ns / 5 875 ns | 10 507 ns / 13 500 ns | 12 209 ns / 19 625 ns | 1 625 ns / 1 792 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case                  |      cron-fast | cron-schedule |   cron-parser |       croner | cron-validate |
| -------------------------- | -------------: | ------------: | ------------: | -----------: | ------------: |
| varied inputs (anti-cache) | ~19 385k ±0.4% | ~466k ±1.0% ✓ | ~120k ±0.3% ✓ | ~96k ±0.4% ✓ | ~620k ±0.3% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case                  |     cron-fast |       cron-schedule |          cron-parser |                croner |       cron-validate |
| -------------------------- | ------------: | ------------------: | -------------------: | --------------------: | ------------------: |
| varied inputs (anti-cache) | 61 ns / 84 ns | 2 362 ns / 5 917 ns | 8 503 ns / 11 708 ns | 10 713 ns / 15 292 ns | 1 656 ns / 2 166 ns |
