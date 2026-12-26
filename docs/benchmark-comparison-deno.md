# Benchmark

> Tested with deno v2.9.10, cron-fast v3.18.0, croner v11.2.1, cron-parser v5.12.0, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by Deno.bench().

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~8 418k     | baseline      |
| cron-schedule | ~252k       | 33.4x faster  |
| cron-parser   | ~40k        | 208.5x faster |
| croner        | ~74k        | 113.8x faster |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~140k       | baseline      |
| cron-schedule | ~5k         | 29.2x faster  |
| cron-parser   | ~1k         | 112.1x faster |
| croner        | ~2k         | 80.4x faster  |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~8 666k     | baseline      |
| cron-schedule | ~204k       | 42.5x faster  |
| cron-parser   | ~45k        | 190.7x faster |
| croner        | ~67k        | 128.4x faster |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~21 053k    | baseline      |
| cron-schedule | ~512k       | 41.1x faster  |
| cron-parser   | ~122k       | 172.9x faster |
| croner        | ~104k       | 202.1x faster |
| cron-validate | ~1 653k     | 12.7x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~23 120k    | baseline      |
| cron-schedule | ~585k       | 39.5x faster  |
| cron-parser   | ~145k       | 158.9x faster |
| croner        | ~106k       | 218.1x faster |
| cron-validate | ~1 397k     | 16.5x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~21 495k    | baseline      |
| cron-schedule | ~521k       | 41.3x faster  |
| cron-parser   | ~123k       | 175.3x faster |
| croner        | ~104k       | 206.3x faster |
| cron-validate | ~1 639k     | 13.1x faster  |

Run benchmarks yourself: `pnpm bench:deno`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser | croner |
| ------------ | --------: | ------------: | ----------: | -----: |
| * * * * *    |  ~11 717k |       ~106k ✓ |      ~39k ✓ | ~75k ✓ |
| 0 0 1 * *    |   ~7 778k |       ~319k ✓ |      ~19k ✓ | ~78k ✓ |
| 0 12 31 * *  |   ~7 611k |       ~330k ✓ |       ~8k ✓ | ~66k ✓ |
| */15 * * * * |   ~7 852k |       ~173k ✓ |      ~70k ✓ | ~75k ✓ |
| 0 9 * * *    |  ~10 898k |       ~269k ✓ |      ~52k ✓ | ~83k ✓ |
| 0 9 15 * 1   |   ~6 839k |       ~327k ✓ |      ~42k ✓ | ~75k ✓ |
| 0 9 * * 1-5  |   ~6 230k |       ~243k ✓ |      ~53k ✓ | ~66k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    |   85 ns / 98 ns | 9 467 ns / 15 417 ns |   25 480 ns / 61 875 ns | 13 395 ns / 35 334 ns |
| 0 0 1 * *    | 129 ns / 156 ns |  3 139 ns / 3 678 ns |  53 307 ns / 146 000 ns | 12 806 ns / 34 459 ns |
| 0 12 31 * *  | 131 ns / 148 ns |  3 027 ns / 3 101 ns | 126 777 ns / 210 167 ns | 15 116 ns / 38 291 ns |
| */15 * * * * | 127 ns / 158 ns |  5 773 ns / 5 995 ns |   14 204 ns / 24 542 ns | 13 311 ns / 33 917 ns |
| 0 9 * * *    |  92 ns / 106 ns |  3 724 ns / 3 850 ns |   19 182 ns / 30 667 ns | 12 007 ns / 20 500 ns |
| 0 9 15 * 1   | 146 ns / 160 ns |  3 060 ns / 3 152 ns |   24 014 ns / 55 125 ns | 13 360 ns / 33 084 ns |
| 0 9 * * 1-5  | 161 ns / 179 ns |  4 112 ns / 4 309 ns |   19 017 ns / 34 625 ns | 15 211 ns / 40 083 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   | cron-fast | cron-schedule | cron-parser | croner |
| ----------- | --------: | ------------: | ----------: | -----: |
| * * * * *   |     ~182k |         ~4k ✓ |       ~2k ✓ |  ~2k ✓ |
| 0 9 * * 1-5 |      ~99k |         ~6k ✓ |       ~1k ✓ |  ~1k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |             cron-fast |           cron-schedule |                 cron-parser |                  croner |
| ----------- | --------------------: | ----------------------: | --------------------------: | ----------------------: |
| * * * * *   |   5 505 ns / 5 638 ns | 260 334 ns / 368 584 ns |     513 054 ns / 661 084 ns | 491 161 ns / 618 958 ns |
| 0 9 * * 1-5 | 10 077 ns / 12 917 ns | 173 343 ns / 284 416 ns | 1 793 494 ns / 2 344 375 ns | 686 628 ns / 831 708 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser | croner |
| ------------ | --------: | ------------: | ----------: | -----: |
| * * * * *    |  ~11 089k |       ~135k ✓ |      ~45k ✓ | ~73k ✓ |
| 0 0 1 * *    |   ~8 113k |       ~247k ✓ |      ~18k ✓ | ~66k ✓ |
| 0 12 31 * *  |   ~7 375k |       ~232k ✓ |      ~17k ✓ | ~64k ✓ |
| */15 * * * * |   ~8 357k |       ~173k ✓ |      ~50k ✓ | ~72k ✓ |
| 0 9 * * *    |  ~11 387k |       ~198k ✓ |      ~56k ✓ | ~68k ✓ |
| 0 9 15 * 1   |   ~7 820k |       ~247k ✓ |      ~72k ✓ | ~67k ✓ |
| 0 9 * * 1-5  |   ~6 524k |       ~195k ✓ |      ~60k ✓ | ~61k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |       cron-schedule |            cron-parser |                croner |
| ------------ | --------------: | ------------------: | ---------------------: | --------------------: |
| * * * * *    |  90 ns / 107 ns | 7 421 ns / 8 626 ns |  22 168 ns / 34 916 ns | 13 631 ns / 20 375 ns |
| 0 0 1 * *    | 123 ns / 138 ns | 4 050 ns / 4 482 ns | 55 529 ns / 102 417 ns | 15 098 ns / 23 709 ns |
| 0 12 31 * *  | 136 ns / 153 ns | 4 303 ns / 4 457 ns |  58 260 ns / 88 542 ns | 15 626 ns / 25 042 ns |
| */15 * * * * | 120 ns / 135 ns | 5 779 ns / 6 044 ns |  19 872 ns / 36 333 ns | 13 803 ns / 20 208 ns |
| 0 9 * * *    |  88 ns / 101 ns | 5 042 ns / 5 176 ns |  17 855 ns / 30 958 ns | 14 779 ns / 27 417 ns |
| 0 9 15 * 1   | 128 ns / 142 ns | 4 056 ns / 4 301 ns |  13 953 ns / 23 208 ns | 14 887 ns / 24 292 ns |
| 0 9 * * 1-5  | 153 ns / 173 ns | 5 120 ns / 5 210 ns |  16 713 ns / 27 291 ns | 16 268 ns / 24 459 ns |

### Validation - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~28 550k |       ~216k ✓ |      ~59k ✓ | ~111k ✓ |     ~1 670k ✓ |
| 0 0 1 * *    |  ~24 663k |       ~715k ✓ |     ~156k ✓ | ~106k ✓ |     ~1 717k ✓ |
| 0 12 31 * *  |  ~22 078k |       ~685k ✓ |     ~153k ✓ | ~106k ✓ |     ~1 693k ✓ |
| */15 * * * * |  ~14 834k |       ~315k ✓ |      ~83k ✓ | ~105k ✓ |     ~1 517k ✓ |
| 0 9 * * *    |  ~22 912k |       ~432k ✓ |     ~110k ✓ | ~106k ✓ |     ~1 658k ✓ |
| 0 9 15 * 1   |  ~20 654k |       ~781k ✓ |     ~174k ✓ | ~102k ✓ |     ~1 734k ✓ |
| 0 9 * * 1-5  |  ~13 681k |       ~439k ✓ |     ~117k ✓ |  ~94k ✓ |     ~1 586k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |                croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | --------------------: | --------------: |
| * * * * *    | 35 ns / 45 ns | 4 621 ns / 4 739 ns | 17 006 ns / 24 917 ns |   9 032 ns / 9 432 ns | 599 ns / 696 ns |
| 0 0 1 * *    | 41 ns / 52 ns | 1 398 ns / 1 513 ns |   6 402 ns / 6 904 ns |  9 393 ns / 10 781 ns | 582 ns / 611 ns |
| 0 12 31 * *  | 45 ns / 57 ns | 1 460 ns / 1 776 ns |   6 529 ns / 6 852 ns |   9 471 ns / 9 811 ns | 591 ns / 626 ns |
| */15 * * * * | 67 ns / 82 ns | 3 178 ns / 3 318 ns | 11 988 ns / 23 792 ns |  9 549 ns / 10 041 ns | 659 ns / 688 ns |
| 0 9 * * *    | 44 ns / 72 ns | 2 313 ns / 2 385 ns |   9 095 ns / 9 994 ns |   9 467 ns / 9 886 ns | 603 ns / 772 ns |
| 0 9 15 * 1   | 48 ns / 64 ns | 1 281 ns / 2 688 ns |   5 749 ns / 5 809 ns |   9 774 ns / 9 939 ns | 577 ns / 605 ns |
| 0 9 * * 1-5  | 73 ns / 89 ns | 2 276 ns / 2 368 ns |   8 546 ns / 9 031 ns | 10 646 ns / 17 333 ns | 631 ns / 667 ns |

### Parsing - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~28 487k |       ~213k ✓ |      ~59k ✓ | ~110k ✓ |     ~1 616k ✓ |
| 0 0 1 * *    |  ~24 873k |       ~716k ✓ |     ~158k ✓ | ~107k ✓ |     ~1 695k ✓ |
| 0 12 31 * *  |  ~22 315k |       ~707k ✓ |     ~155k ✓ | ~104k ✓ |     ~1 680k ✓ |
| */15 * * * * |  ~14 982k |       ~311k ✓ |      ~85k ✓ | ~106k ✓ |     ~1 540k ✓ |
| 0 9 * * *    |  ~24 638k |       ~442k ✓ |     ~111k ✓ | ~107k ✓ |     ~1 665k ✓ |
| 0 9 15 * 1   |  ~21 329k |       ~816k ✓ |     ~175k ✓ | ~103k ✓ |     ~1 702k ✓ |
| 0 9 * * 1-5  |  ~13 840k |       ~440k ✓ |     ~116k ✓ |  ~92k ✓ |     ~1 574k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |                croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | --------------------: | --------------: |
| * * * * *    | 35 ns / 46 ns | 4 698 ns / 4 813 ns | 17 006 ns / 34 000 ns |   9 066 ns / 9 341 ns | 619 ns / 652 ns |
| 0 0 1 * *    | 40 ns / 53 ns | 1 397 ns / 1 629 ns |   6 345 ns / 6 518 ns |   9 367 ns / 9 903 ns | 590 ns / 618 ns |
| 0 12 31 * *  | 45 ns / 57 ns | 1 415 ns / 1 667 ns |   6 472 ns / 6 610 ns |  9 598 ns / 10 146 ns | 595 ns / 625 ns |
| */15 * * * * | 67 ns / 80 ns | 3 218 ns / 5 191 ns | 11 764 ns / 18 083 ns |   9 421 ns / 9 624 ns | 649 ns / 677 ns |
| 0 9 * * *    | 41 ns / 53 ns | 2 263 ns / 2 360 ns |   9 001 ns / 9 196 ns |   9 352 ns / 9 695 ns | 600 ns / 803 ns |
| 0 9 15 * 1   | 47 ns / 60 ns | 1 225 ns / 1 300 ns |   5 709 ns / 5 775 ns |   9 685 ns / 9 958 ns | 587 ns / 632 ns |
| 0 9 * * 1-5  | 72 ns / 86 ns | 2 270 ns / 2 365 ns |   8 607 ns / 9 196 ns | 10 911 ns / 20 375 ns | 635 ns / 659 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| --------- | --------: | ------------: | ----------: | ------: | ------------: |
| varied    |  ~23 120k |       ~585k ✓ |     ~145k ✓ | ~106k ✓ |     ~1 397k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case |     cron-fast |       cron-schedule |         cron-parser |              croner |   cron-validate |
| --------- | ------------: | ------------------: | ------------------: | ------------------: | --------------: |
| varied    | 43 ns / 54 ns | 1 710 ns / 1 840 ns | 6 873 ns / 7 061 ns | 9 432 ns / 9 711 ns | 716 ns / 745 ns |
