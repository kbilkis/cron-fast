# Benchmark

> Tested with bun v1.4.2, cron-fast v3.16.0, croner v11.0.1, cron-parser v5.10.7, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by mitata.

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~7 581k     | baseline      |
| cron-schedule | ~291k       | 26.1x faster  |
| cron-parser   | ~49k        | 155.5x faster |
| croner        | ~107k       | 70.6x faster  |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast |
| ------------- | ----------- | ------------ |
| **cron-fast** | ~148k       | baseline     |
| cron-schedule | ~7k         | 22.6x faster |
| cron-parser   | ~1k         | 99.0x faster |
| croner        | ~3k         | 45.0x faster |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~7 234k     | baseline      |
| cron-schedule | ~238k       | 30.4x faster  |
| cron-parser   | ~52k        | 138.9x faster |
| croner        | ~108k       | 67.0x faster  |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~23 641k    | baseline      |
| cron-schedule | ~475k       | 49.8x faster  |
| cron-parser   | ~155k       | 152.6x faster |
| croner        | ~147k       | 161.0x faster |
| cron-validate | ~1 297k     | 18.2x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~21 948k    | baseline      |
| cron-schedule | ~454k       | 48.3x faster  |
| cron-parser   | ~165k       | 132.8x faster |
| croner        | ~141k       | 155.6x faster |
| cron-validate | ~929k       | 23.6x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~22 909k    | baseline      |
| cron-schedule | ~468k       | 49.0x faster  |
| cron-parser   | ~154k       | 148.4x faster |
| croner        | ~153k       | 150.1x faster |
| cron-validate | ~1 286k     | 17.8x faster  |

Run benchmarks yourself: `pnpm bench:bun`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner |
| ------------ | --------: | ------------: | ----------: | ------: |
| * * * * *    |  ~11 337k |       ~146k ✓ |      ~39k ✓ | ~106k ✓ |
| 0 0 1 * *    |   ~7 672k |       ~373k ✓ |      ~25k ✓ | ~116k ✓ |
| 0 12 31 * *  |   ~7 213k |       ~380k ✓ |      ~10k ✓ | ~108k ✓ |
| */15 * * * * |   ~7 106k |       ~191k ✓ |      ~82k ✓ | ~116k ✓ |
| 0 9 * * *    |   ~7 987k |       ~284k ✓ |      ~64k ✓ | ~124k ✓ |
| 0 9 15 * 1   |   ~5 184k |       ~393k ✓ |      ~55k ✓ |  ~96k ✓ |
| 0 9 * * 1-5  |   ~6 572k |       ~267k ✓ |      ~66k ✓ |  ~85k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |            cron-parser |                croner |
| ------------ | --------------: | -------------------: | ---------------------: | --------------------: |
| * * * * *    |  88 ns / 171 ns | 6 840 ns / 10 875 ns |  25 463 ns / 50 000 ns |  9 425 ns / 17 708 ns |
| 0 0 1 * *    | 130 ns / 217 ns |  2 684 ns / 2 893 ns |  40 714 ns / 54 916 ns |   8 601 ns / 9 311 ns |
| 0 12 31 * *  | 139 ns / 221 ns |  2 629 ns / 2 798 ns | 96 837 ns / 153 250 ns |   9 301 ns / 9 546 ns |
| */15 * * * * | 141 ns / 229 ns |  5 239 ns / 5 457 ns |  12 167 ns / 12 449 ns |   8 600 ns / 9 042 ns |
| 0 9 * * *    | 125 ns / 209 ns |  3 519 ns / 3 725 ns |  15 673 ns / 15 925 ns |   8 072 ns / 8 471 ns |
| 0 9 15 * 1   | 193 ns / 279 ns |  2 545 ns / 2 772 ns |  18 300 ns / 19 216 ns | 10 420 ns / 11 005 ns |
| 0 9 * * 1-5  | 152 ns / 214 ns |  3 743 ns / 3 939 ns |  15 049 ns / 15 536 ns | 11 733 ns / 11 911 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   | cron-fast | cron-schedule | cron-parser | croner |
| ----------- | --------: | ------------: | ----------: | -----: |
| * * * * *   |     ~212k |         ~5k ✓ |       ~2k ✓ |  ~5k ✓ |
| 0 9 * * 1-5 |      ~84k |         ~8k ✓ |       ~1k ✓ |  ~1k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |             cron-fast |           cron-schedule |                 cron-parser |                  croner |
| ----------- | --------------------: | ----------------------: | --------------------------: | ----------------------: |
| * * * * *   |   4 707 ns / 4 944 ns | 209 861 ns / 295 125 ns |     432 870 ns / 593 167 ns | 190 921 ns / 241 792 ns |
| 0 9 * * 1-5 | 11 875 ns / 12 127 ns | 120 015 ns / 138 125 ns | 1 453 694 ns / 2 089 375 ns | 735 610 ns / 873 250 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner |
| ------------ | --------: | ------------: | ----------: | ------: |
| * * * * *    |   ~9 808k |       ~146k ✓ |      ~45k ✓ | ~116k ✓ |
| 0 0 1 * *    |   ~7 386k |       ~279k ✓ |      ~12k ✓ | ~111k ✓ |
| 0 12 31 * *  |   ~6 724k |       ~292k ✓ |      ~12k ✓ | ~101k ✓ |
| */15 * * * * |   ~6 119k |       ~194k ✓ |      ~60k ✓ | ~116k ✓ |
| 0 9 * * *    |   ~7 223k |       ~230k ✓ |      ~67k ✓ | ~112k ✓ |
| 0 9 15 * 1   |   ~7 070k |       ~299k ✓ |      ~95k ✓ | ~108k ✓ |
| 0 9 * * 1-5  |   ~6 312k |       ~227k ✓ |      ~74k ✓ |  ~91k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |       cron-schedule |            cron-parser |                croner |
| ------------ | --------------: | ------------------: | ---------------------: | --------------------: |
| * * * * *    | 102 ns / 135 ns | 6 864 ns / 7 141 ns |  22 283 ns / 22 781 ns |   8 612 ns / 9 474 ns |
| 0 0 1 * *    | 135 ns / 175 ns | 3 578 ns / 3 783 ns | 84 176 ns / 112 916 ns |   9 048 ns / 9 458 ns |
| 0 12 31 * *  | 149 ns / 189 ns | 3 426 ns / 3 594 ns | 85 858 ns / 116 958 ns |  9 877 ns / 10 746 ns |
| */15 * * * * | 163 ns / 206 ns | 5 157 ns / 5 323 ns |  16 719 ns / 16 910 ns |   8 628 ns / 9 329 ns |
| 0 9 * * *    | 138 ns / 176 ns | 4 354 ns / 4 587 ns |  14 824 ns / 15 153 ns |  8 890 ns / 10 079 ns |
| 0 9 15 * 1   | 141 ns / 175 ns | 3 340 ns / 3 588 ns |  10 563 ns / 10 923 ns |  9 268 ns / 10 570 ns |
| 0 9 * * 1-5  | 158 ns / 193 ns | 4 397 ns / 4 560 ns |  13 458 ns / 13 527 ns | 10 965 ns / 11 761 ns |

### Validation - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~28 579k |       ~224k ✓ |      ~60k ✓ | ~162k ✓ |     ~1 245k ✓ |
| 0 0 1 * *    |  ~28 038k |       ~615k ✓ |     ~194k ✓ | ~155k ✓ |     ~1 307k ✓ |
| 0 12 31 * *  |  ~23 497k |       ~620k ✓ |     ~202k ✓ | ~152k ✓ |     ~1 272k ✓ |
| */15 * * * * |  ~16 367k |       ~323k ✓ |     ~101k ✓ | ~151k ✓ |     ~1 356k ✓ |
| 0 9 * * *    |  ~28 682k |       ~408k ✓ |     ~136k ✓ | ~158k ✓ |     ~1 330k ✓ |
| 0 9 15 * 1   |  ~24 684k |       ~726k ✓ |     ~246k ✓ | ~155k ✓ |     ~1 282k ✓ |
| 0 9 * * 1-5  |  ~15 638k |       ~408k ✓ |     ~146k ✓ |  ~95k ✓ |     ~1 287k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |                croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | --------------------: | --------------: |
| * * * * *    | 35 ns / 48 ns | 4 469 ns / 4 659 ns | 16 748 ns / 17 040 ns |   6 184 ns / 7 031 ns | 803 ns / 903 ns |
| 0 0 1 * *    | 36 ns / 41 ns | 1 627 ns / 1 899 ns |   5 152 ns / 5 273 ns |   6 435 ns / 7 268 ns | 765 ns / 867 ns |
| 0 12 31 * *  | 43 ns / 57 ns | 1 614 ns / 1 895 ns |   4 947 ns / 5 147 ns |   6 579 ns / 7 995 ns | 786 ns / 891 ns |
| */15 * * * * | 61 ns / 72 ns | 3 100 ns / 3 299 ns |  9 878 ns / 10 123 ns |   6 603 ns / 8 197 ns | 738 ns / 854 ns |
| 0 9 * * *    | 35 ns / 48 ns | 2 448 ns / 2 786 ns |   7 363 ns / 7 581 ns |   6 346 ns / 7 177 ns | 752 ns / 845 ns |
| 0 9 15 * 1   | 41 ns / 54 ns | 1 378 ns / 1 687 ns |   4 071 ns / 4 253 ns |   6 468 ns / 7 312 ns | 780 ns / 895 ns |
| 0 9 * * 1-5  | 64 ns / 79 ns | 2 450 ns / 2 684 ns |   6 857 ns / 6 974 ns | 10 521 ns / 14 960 ns | 777 ns / 875 ns |

### Parsing - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~26 894k |       ~226k ✓ |      ~59k ✓ | ~158k ✓ |     ~1 237k ✓ |
| 0 0 1 * *    |  ~25 600k |       ~621k ✓ |     ~204k ✓ | ~157k ✓ |     ~1 329k ✓ |
| 0 12 31 * *  |  ~23 775k |       ~611k ✓ |     ~201k ✓ | ~158k ✓ |     ~1 290k ✓ |
| */15 * * * * |  ~16 206k |       ~326k ✓ |     ~102k ✓ | ~158k ✓ |     ~1 357k ✓ |
| 0 9 * * *    |  ~27 448k |       ~385k ✓ |     ~132k ✓ | ~159k ✓ |     ~1 215k ✓ |
| 0 9 15 * 1   |  ~24 868k |       ~697k ✓ |     ~241k ✓ | ~151k ✓ |     ~1 285k ✓ |
| 0 9 * * 1-5  |  ~15 570k |       ~408k ✓ |     ~142k ✓ | ~128k ✓ |     ~1 287k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |              croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | ------------------: | --------------: |
| * * * * *    | 37 ns / 62 ns | 4 419 ns / 4 667 ns | 16 830 ns / 17 081 ns | 6 316 ns / 7 328 ns | 808 ns / 908 ns |
| 0 0 1 * *    | 39 ns / 50 ns | 1 611 ns / 1 899 ns |   4 912 ns / 5 040 ns | 6 363 ns / 6 630 ns | 752 ns / 852 ns |
| 0 12 31 * *  | 42 ns / 49 ns | 1 637 ns / 1 967 ns |   4 984 ns / 5 413 ns | 6 346 ns / 6 582 ns | 775 ns / 862 ns |
| */15 * * * * | 62 ns / 80 ns | 3 071 ns / 3 275 ns |   9 798 ns / 9 883 ns | 6 317 ns / 7 658 ns | 737 ns / 835 ns |
| 0 9 * * *    | 36 ns / 85 ns | 2 598 ns / 2 904 ns |   7 581 ns / 7 770 ns | 6 301 ns / 6 971 ns | 823 ns / 963 ns |
| 0 9 15 * 1   | 40 ns / 45 ns | 1 434 ns / 1 805 ns |   4 156 ns / 4 377 ns | 6 622 ns / 7 414 ns | 778 ns / 888 ns |
| 0 9 * * 1-5  | 64 ns / 80 ns | 2 450 ns / 2 695 ns |   7 041 ns / 7 227 ns | 7 842 ns / 9 139 ns | 777 ns / 886 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| --------- | --------: | ------------: | ----------: | ------: | ------------: |
| varied    |  ~21 948k |       ~454k ✓ |     ~165k ✓ | ~141k ✓ |       ~929k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case |     cron-fast |       cron-schedule |          cron-parser |               croner |       cron-validate |
| --------- | ------------: | ------------------: | -------------------: | -------------------: | ------------------: |
| varied    | 46 ns / 77 ns | 2 202 ns / 5 250 ns | 6 049 ns / 11 584 ns | 7 089 ns / 15 333 ns | 1 077 ns / 3 500 ns |
