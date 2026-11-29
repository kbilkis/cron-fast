# Benchmark

> Tested with node v24.19.0, cron-fast v3.16.0, croner v11.0.1, cron-parser v5.10.7, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by vitest bench (tinybench).

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~6 126k     | baseline      |
| cron-schedule | ~238k       | 25.8x faster  |
| cron-parser   | ~40k        | 152.5x faster |
| croner        | ~64k        | 95.0x faster  |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast |
| ------------- | ----------- | ------------ |
| **cron-fast** | ~124k       | baseline     |
| cron-schedule | ~5k         | 25.7x faster |
| cron-parser   | ~1k         | 95.8x faster |
| croner        | ~2k         | 73.5x faster |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~5 735k     | baseline      |
| cron-schedule | ~186k       | 30.9x faster  |
| cron-parser   | ~42k        | 136.7x faster |
| croner        | ~68k        | 84.2x faster  |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~16 439k    | baseline      |
| cron-schedule | ~438k       | 37.6x faster  |
| cron-parser   | ~104k       | 157.5x faster |
| croner        | ~97k        | 169.3x faster |
| cron-validate | ~663k       | 24.8x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~16 798k    | baseline      |
| cron-schedule | ~468k       | 35.9x faster  |
| cron-parser   | ~129k       | 130.6x faster |
| croner        | ~97k        | 172.7x faster |
| cron-validate | ~630k       | 26.7x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~16 672k    | baseline      |
| cron-schedule | ~438k       | 38.1x faster  |
| cron-parser   | ~104k       | 160.1x faster |
| croner        | ~96k        | 174.3x faster |
| cron-validate | ~670k       | 24.9x faster  |

Run benchmarks yourself: `pnpm bench`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    |     cron-fast | cron-schedule |  cron-parser |       croner |
| ------------ | ------------: | ------------: | -----------: | -----------: |
| * * * * *    | ~9 288k ±0.1% | ~112k ±0.5% ✓ | ~41k ±0.3% ✓ | ~69k ±0.3% ✓ |
| 0 0 1 * *    | ~6 082k ±0.3% | ~309k ±0.7% ✓ | ~20k ±0.3% ✓ | ~69k ±0.3% ✓ |
| 0 12 31 * *  | ~5 801k ±0.3% | ~301k ±0.7% ✓ |  ~8k ±0.5% ✓ | ~60k ±0.3% ✓ |
| */15 * * * * | ~5 523k ±0.3% | ~156k ±0.5% ✓ | ~67k ±0.2% ✓ | ~67k ±0.3% ✓ |
| 0 9 * * *    | ~6 542k ±0.3% | ~242k ±0.5% ✓ | ~51k ±0.3% ✓ | ~71k ±0.3% ✓ |
| 0 9 15 * 1   | ~4 660k ±0.3% | ~315k ±0.8% ✓ | ~43k ±0.3% ✓ | ~60k ±2.1% ✓ |
| 0 9 * * 1-5  | ~4 987k ±0.5% | ~229k ±0.7% ✓ | ~52k ±0.3% ✓ | ~56k ±0.3% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    | 114 ns / 125 ns | 9 270 ns / 13 333 ns |   25 035 ns / 42 250 ns | 14 938 ns / 24 083 ns |
| 0 0 1 * *    | 171 ns / 209 ns |  3 347 ns / 3 916 ns |   49 805 ns / 63 060 ns | 14 786 ns / 19 792 ns |
| 0 12 31 * *  | 177 ns / 209 ns |  3 450 ns / 4 625 ns | 126 027 ns / 267 687 ns | 16 957 ns / 23 844 ns |
| */15 * * * * | 189 ns / 250 ns | 6 642 ns / 10 334 ns |   15 162 ns / 19 125 ns | 15 220 ns / 19 083 ns |
| 0 9 * * *    | 160 ns / 208 ns |  4 278 ns / 7 083 ns |   20 127 ns / 30 667 ns | 14 519 ns / 18 084 ns |
| 0 9 15 * 1   | 222 ns / 292 ns |  3 341 ns / 6 167 ns |   23 860 ns / 35 953 ns | 17 350 ns / 30 427 ns |
| 0 9 * * 1-5  | 210 ns / 292 ns |  4 573 ns / 8 000 ns |   19 502 ns / 26 291 ns | 18 373 ns / 30 435 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   |   cron-fast | cron-schedule | cron-parser |      croner |
| ----------- | ----------: | ------------: | ----------: | ----------: |
| * * * * *   | ~160k ±0.3% |   ~4k ±0.3% ✓ | ~2k ±0.4% ✓ | ~3k ±0.3% ✓ |
| 0 9 * * 1-5 |  ~87k ±0.3% |   ~6k ±0.3% ✓ | ~1k ±0.4% ✓ | ~1k ±0.3% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |             cron-fast |           cron-schedule |                 cron-parser |                      croner |
| ----------- | --------------------: | ----------------------: | --------------------------: | --------------------------: |
| * * * * *   |   6 404 ns / 9 334 ns | 277 321 ns / 396 544 ns |     502 597 ns / 674 644 ns |     393 810 ns / 515 797 ns |
| 0 9 * * 1-5 | 11 664 ns / 16 000 ns | 166 973 ns / 265 399 ns | 1 722 157 ns / 2 007 300 ns | 1 220 919 ns / 1 405 092 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    |     cron-fast | cron-schedule |  cron-parser |       croner |
| ------------ | ------------: | ------------: | -----------: | -----------: |
| * * * * *    | ~7 549k ±0.4% | ~109k ±0.5% ✓ | ~44k ±0.3% ✓ | ~76k ±0.3% ✓ |
| 0 0 1 * *    | ~5 702k ±0.1% | ~224k ±0.6% ✓ |  ~9k ±0.5% ✓ | ~65k ±0.4% ✓ |
| 0 12 31 * *  | ~5 534k ±0.3% | ~208k ±0.5% ✓ |  ~9k ±0.5% ✓ | ~64k ±0.4% ✓ |
| */15 * * * * | ~4 921k ±0.1% | ~156k ±0.5% ✓ | ~49k ±0.3% ✓ | ~74k ±0.3% ✓ |
| 0 9 * * *    | ~5 890k ±0.3% | ~185k ±0.6% ✓ | ~55k ±0.3% ✓ | ~70k ±0.4% ✓ |
| 0 9 15 * 1   | ~5 671k ±0.1% | ~235k ±0.6% ✓ | ~70k ±0.3% ✓ | ~69k ±0.4% ✓ |
| 0 9 * * 1-5  | ~4 878k ±0.1% | ~183k ±0.6% ✓ | ~58k ±0.3% ✓ | ~60k ±0.3% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    | 138 ns / 167 ns | 9 577 ns / 14 292 ns |   23 396 ns / 42 333 ns | 13 570 ns / 19 625 ns |
| 0 0 1 * *    | 179 ns / 209 ns |  4 633 ns / 7 708 ns | 108 590 ns / 180 210 ns | 15 848 ns / 26 126 ns |
| 0 12 31 * *  | 189 ns / 250 ns |  4 972 ns / 7 792 ns | 119 743 ns / 237 807 ns | 16 131 ns / 30 754 ns |
| */15 * * * * | 209 ns / 291 ns | 6 632 ns / 10 167 ns |   20 685 ns / 31 922 ns | 13 996 ns / 23 958 ns |
| 0 9 * * *    | 177 ns / 209 ns |  5 635 ns / 8 750 ns |   18 451 ns / 22 833 ns | 14 861 ns / 25 340 ns |
| 0 9 15 * 1   | 181 ns / 250 ns |  4 418 ns / 7 459 ns |   14 607 ns / 25 975 ns | 14 897 ns / 21 865 ns |
| 0 9 * * 1-5  | 211 ns / 250 ns |  5 674 ns / 8 667 ns |   17 592 ns / 24 667 ns | 17 211 ns / 26 500 ns |

### Validation - Throughput (ops/sec)

| Test Case    |      cron-fast | cron-schedule |   cron-parser |        croner | cron-validate |
| ------------ | -------------: | ------------: | ------------: | ------------: | ------------: |
| * * * * *    | ~21 204k ±0.4% | ~180k ±0.6% ✓ |  ~54k ±0.5% ✓ | ~100k ±0.3% ✓ | ~633k ±0.2% ✓ |
| 0 0 1 * *    | ~19 258k ±0.4% | ~589k ±1.1% ✓ | ~132k ±0.3% ✓ |  ~98k ±0.3% ✓ | ~681k ±0.2% ✓ |
| 0 12 31 * *  | ~17 333k ±0.4% | ~575k ±1.1% ✓ | ~129k ±0.3% ✓ |  ~98k ±0.3% ✓ | ~653k ±0.2% ✓ |
| */15 * * * * | ~11 499k ±0.3% | ~273k ±0.7% ✓ |  ~76k ±0.3% ✓ |  ~99k ±0.3% ✓ | ~694k ±0.2% ✓ |
| 0 9 * * *    | ~19 426k ±0.5% | ~378k ±0.8% ✓ |  ~96k ±0.3% ✓ | ~100k ±0.3% ✓ | ~682k ±0.3% ✓ |
| 0 9 15 * 1   | ~15 532k ±0.4% | ~689k ±1.3% ✓ | ~144k ±0.3% ✓ |  ~98k ±0.3% ✓ | ~666k ±0.3% ✓ |
| 0 9 * * 1-5  | ~10 822k ±0.3% | ~380k ±0.8% ✓ | ~100k ±0.3% ✓ |  ~86k ±0.3% ✓ | ~629k ±0.1% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |      cron-fast |       cron-schedule |           cron-parser |                croner |       cron-validate |
| ------------ | -------------: | ------------------: | --------------------: | --------------------: | ------------------: |
| * * * * *    |  54 ns / 84 ns | 5 829 ns / 9 667 ns | 18 802 ns / 28 792 ns | 10 267 ns / 14 417 ns | 1 611 ns / 2 042 ns |
| 0 0 1 * *    |  61 ns / 84 ns | 1 829 ns / 2 833 ns |  7 746 ns / 10 458 ns | 10 423 ns / 13 959 ns | 1 499 ns / 1 958 ns |
| 0 12 31 * *  |  68 ns / 84 ns | 1 885 ns / 2 875 ns |  7 956 ns / 11 916 ns | 10 537 ns / 15 455 ns | 1 564 ns / 2 208 ns |
| */15 * * * * | 91 ns / 125 ns | 3 845 ns / 6 459 ns | 13 477 ns / 20 708 ns | 10 422 ns / 14 959 ns | 1 475 ns / 2 125 ns |
| 0 9 * * *    |  61 ns / 84 ns | 2 791 ns / 3 792 ns | 10 603 ns / 14 454 ns | 10 254 ns / 14 000 ns | 1 503 ns / 2 084 ns |
| 0 9 15 * 1   |  74 ns / 84 ns | 1 588 ns / 2 416 ns |  7 103 ns / 10 084 ns | 10 496 ns / 14 542 ns | 1 538 ns / 2 208 ns |
| 0 9 * * 1-5  | 99 ns / 125 ns | 2 796 ns / 5 500 ns | 10 234 ns / 13 953 ns | 11 911 ns / 17 916 ns | 1 613 ns / 1 833 ns |

### Parsing - Throughput (ops/sec)

| Test Case    |      cron-fast | cron-schedule |   cron-parser |       croner | cron-validate |
| ------------ | -------------: | ------------: | ------------: | -----------: | ------------: |
| * * * * *    | ~21 371k ±0.5% | ~178k ±0.6% ✓ |  ~55k ±0.3% ✓ | ~99k ±0.4% ✓ | ~643k ±0.6% ✓ |
| 0 0 1 * *    | ~19 606k ±0.4% | ~588k ±1.1% ✓ | ~132k ±0.3% ✓ | ~98k ±0.3% ✓ | ~684k ±0.3% ✓ |
| 0 12 31 * *  | ~17 430k ±0.4% | ~586k ±1.2% ✓ | ~130k ±0.3% ✓ | ~96k ±0.4% ✓ | ~675k ±0.3% ✓ |
| */15 * * * * | ~11 537k ±0.2% | ~269k ±0.8% ✓ |  ~76k ±0.3% ✓ | ~98k ±0.4% ✓ | ~713k ±0.3% ✓ |
| 0 9 * * *    | ~19 521k ±0.5% | ~380k ±0.9% ✓ |  ~97k ±0.3% ✓ | ~99k ±0.4% ✓ | ~651k ±0.2% ✓ |
| 0 9 15 * 1   | ~16 523k ±0.4% | ~691k ±1.2% ✓ | ~144k ±0.4% ✓ | ~95k ±0.4% ✓ | ~657k ±0.2% ✓ |
| 0 9 * * 1-5  | ~10 715k ±0.3% | ~373k ±0.9% ✓ |  ~97k ±0.3% ✓ | ~85k ±0.3% ✓ | ~668k ±0.1% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |           cron-parser |                croner |       cron-validate |
| ------------ | --------------: | -------------------: | --------------------: | --------------------: | ------------------: |
| * * * * *    |   54 ns / 84 ns | 5 964 ns / 10 500 ns | 18 639 ns / 29 188 ns | 10 470 ns / 16 331 ns | 1 603 ns / 2 042 ns |
| 0 0 1 * *    |   60 ns / 84 ns |  1 837 ns / 3 000 ns |  7 732 ns / 10 625 ns | 10 501 ns / 15 959 ns | 1 493 ns / 1 958 ns |
| 0 12 31 * *  |   68 ns / 84 ns |  1 834 ns / 2 375 ns |  7 881 ns / 10 417 ns | 10 734 ns / 17 291 ns | 1 515 ns / 1 959 ns |
| */15 * * * * |  91 ns / 125 ns |  3 974 ns / 7 375 ns | 13 426 ns / 20 508 ns | 10 622 ns / 17 625 ns | 1 448 ns / 2 084 ns |
| 0 9 * * *    |   60 ns / 84 ns |  2 794 ns / 5 000 ns | 10 475 ns / 13 583 ns | 10 462 ns / 17 167 ns | 1 573 ns / 2 125 ns |
| 0 9 15 * 1   |   71 ns / 84 ns |  1 581 ns / 3 083 ns |   7 087 ns / 9 666 ns | 10 903 ns / 15 994 ns | 1 553 ns / 2 000 ns |
| 0 9 * * 1-5  | 100 ns / 125 ns |  2 860 ns / 5 667 ns | 10 647 ns / 14 583 ns | 12 043 ns / 16 485 ns | 1 521 ns / 1 750 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case                  |      cron-fast | cron-schedule |   cron-parser |       croner | cron-validate |
| -------------------------- | -------------: | ------------: | ------------: | -----------: | ------------: |
| varied inputs (anti-cache) | ~16 798k ±0.4% | ~468k ±1.0% ✓ | ~129k ±0.3% ✓ | ~97k ±0.3% ✓ | ~630k ±0.2% ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case                  |     cron-fast |       cron-schedule |          cron-parser |                croner |       cron-validate |
| -------------------------- | ------------: | ------------------: | -------------------: | --------------------: | ------------------: |
| varied inputs (anti-cache) | 70 ns / 84 ns | 2 318 ns / 5 000 ns | 7 935 ns / 11 125 ns | 10 572 ns / 14 625 ns | 1 626 ns / 2 334 ns |
