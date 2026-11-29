# Benchmark

> Tested with deno v2.9.8, cron-fast v3.16.0, croner v11.0.1, cron-parser v5.10.7, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by Deno.bench().

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~6 219k     | baseline      |
| cron-schedule | ~260k       | 23.9x faster  |
| cron-parser   | ~42k        | 146.9x faster |
| croner        | ~69k        | 90.6x faster  |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast |
| ------------- | ----------- | ------------ |
| **cron-fast** | ~112k       | baseline     |
| cron-schedule | ~5k         | 22.5x faster |
| cron-parser   | ~1k         | 85.5x faster |
| croner        | ~1k         | 82.3x faster |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~6 622k     | baseline      |
| cron-schedule | ~208k       | 31.8x faster  |
| cron-parser   | ~45k        | 146.4x faster |
| croner        | ~63k        | 104.4x faster |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 189k    | baseline      |
| cron-schedule | ~523k       | 34.8x faster  |
| cron-parser   | ~128k       | 142.1x faster |
| croner        | ~93k        | 195.9x faster |
| cron-validate | ~1 705k     | 10.7x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 815k    | baseline      |
| cron-schedule | ~618k       | 30.5x faster  |
| cron-parser   | ~157k       | 119.6x faster |
| croner        | ~99k        | 190.1x faster |
| cron-validate | ~1 456k     | 12.9x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~18 652k    | baseline      |
| cron-schedule | ~525k       | 35.5x faster  |
| cron-parser   | ~130k       | 143.3x faster |
| croner        | ~96k        | 194.2x faster |
| cron-validate | ~1 697k     | 11.0x faster  |

Run benchmarks yourself: `pnpm bench:deno`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser | croner |
| ------------ | --------: | ------------: | ----------: | -----: |
| * * * * *    |   ~8 991k |       ~104k ✓ |      ~39k ✓ | ~72k ✓ |
| 0 0 1 * *    |   ~6 165k |       ~336k ✓ |      ~20k ✓ | ~76k ✓ |
| 0 12 31 * *  |   ~5 852k |       ~338k ✓ |       ~8k ✓ | ~66k ✓ |
| */15 * * * * |   ~5 640k |       ~176k ✓ |      ~74k ✓ | ~71k ✓ |
| 0 9 * * *    |   ~6 691k |       ~270k ✓ |      ~54k ✓ | ~75k ✓ |
| 0 9 15 * 1   |   ~5 034k |       ~347k ✓ |      ~45k ✓ | ~64k ✓ |
| 0 9 * * 1-5  |   ~5 163k |       ~251k ✓ |      ~55k ✓ | ~56k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    | 111 ns / 125 ns | 9 613 ns / 17 958 ns |   25 415 ns / 59 042 ns | 13 864 ns / 37 792 ns |
| 0 0 1 * *    | 162 ns / 179 ns |  2 978 ns / 3 543 ns |   49 169 ns / 96 709 ns | 13 214 ns / 35 292 ns |
| 0 12 31 * *  | 171 ns / 188 ns |  2 958 ns / 3 048 ns | 121 658 ns / 187 583 ns | 15 038 ns / 19 875 ns |
| */15 * * * * | 177 ns / 194 ns |  5 668 ns / 5 940 ns |   13 453 ns / 15 833 ns | 14 067 ns / 19 125 ns |
| 0 9 * * *    | 149 ns / 165 ns |  3 701 ns / 3 845 ns |   18 565 ns / 25 708 ns | 13 303 ns / 18 708 ns |
| 0 9 15 * 1   | 199 ns / 215 ns |  2 883 ns / 3 003 ns |   22 166 ns / 27 250 ns | 15 572 ns / 19 625 ns |
| 0 9 * * 1-5  | 194 ns / 204 ns |  3 990 ns / 4 197 ns |   18 111 ns / 31 917 ns | 17 884 ns / 36 791 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   | cron-fast | cron-schedule | cron-parser | croner |
| ----------- | --------: | ------------: | ----------: | -----: |
| * * * * *   |     ~142k |         ~4k ✓ |       ~2k ✓ |  ~2k ✓ |
| 0 9 * * 1-5 |      ~82k |         ~6k ✓ |       ~1k ✓ |  ~1k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |             cron-fast |           cron-schedule |                 cron-parser |                      croner |
| ----------- | --------------------: | ----------------------: | --------------------------: | --------------------------: |
| * * * * *   |   7 018 ns / 7 171 ns | 251 932 ns / 329 667 ns |     488 191 ns / 557 917 ns |     522 136 ns / 651 542 ns |
| 0 9 * * 1-5 | 12 269 ns / 14 167 ns | 167 505 ns / 213 542 ns | 1 751 002 ns / 2 057 250 ns | 1 241 908 ns / 1 515 292 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser | croner |
| ------------ | --------: | ------------: | ----------: | -----: |
| * * * * *    |   ~8 993k |       ~133k ✓ |      ~47k ✓ | ~68k ✓ |
| 0 0 1 * *    |   ~6 496k |       ~257k ✓ |       ~9k ✓ | ~63k ✓ |
| 0 12 31 * *  |   ~6 081k |       ~232k ✓ |       ~9k ✓ | ~62k ✓ |
| */15 * * * * |   ~5 692k |       ~175k ✓ |      ~53k ✓ | ~68k ✓ |
| 0 9 * * *    |   ~7 064k |       ~204k ✓ |      ~57k ✓ | ~64k ✓ |
| 0 9 15 * 1   |   ~6 588k |       ~259k ✓ |      ~78k ✓ | ~65k ✓ |
| 0 9 * * 1-5  |   ~5 437k |       ~196k ✓ |      ~63k ✓ | ~54k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |       cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | ------------------: | ----------------------: | --------------------: |
| * * * * *    | 111 ns / 122 ns | 7 507 ns / 7 859 ns |   21 286 ns / 25 708 ns | 14 665 ns / 18 125 ns |
| 0 0 1 * *    | 154 ns / 175 ns | 3 896 ns / 3 986 ns | 107 489 ns / 203 625 ns | 15 947 ns / 18 375 ns |
| 0 12 31 * *  | 164 ns / 177 ns | 4 307 ns / 4 483 ns | 114 896 ns / 219 417 ns | 16 153 ns / 19 167 ns |
| */15 * * * * | 176 ns / 190 ns | 5 704 ns / 5 808 ns |   18 745 ns / 21 417 ns | 14 675 ns / 15 833 ns |
| 0 9 * * *    | 142 ns / 154 ns | 4 909 ns / 5 023 ns |   17 436 ns / 29 167 ns | 15 551 ns / 20 917 ns |
| 0 9 15 * 1   | 152 ns / 164 ns | 3 860 ns / 3 912 ns |   12 873 ns / 15 459 ns | 15 482 ns / 16 667 ns |
| 0 9 * * 1-5  | 184 ns / 207 ns | 5 102 ns / 5 301 ns |   15 836 ns / 22 750 ns | 18 512 ns / 31 834 ns |

### Validation - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser | croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | -----: | ------------: |
| * * * * *    |  ~22 654k |       ~209k ✓ |      ~61k ✓ | ~94k ✓ |     ~1 693k ✓ |
| 0 0 1 * *    |  ~20 724k |       ~717k ✓ |     ~168k ✓ | ~94k ✓ |     ~1 734k ✓ |
| 0 12 31 * *  |  ~18 408k |       ~714k ✓ |     ~160k ✓ | ~96k ✓ |     ~1 778k ✓ |
| */15 * * * * |  ~12 839k |       ~311k ✓ |      ~87k ✓ | ~92k ✓ |     ~1 594k ✓ |
| 0 9 * * *    |  ~21 656k |       ~436k ✓ |     ~115k ✓ | ~94k ✓ |     ~1 726k ✓ |
| 0 9 15 * 1   |  ~18 698k |       ~827k ✓ |     ~185k ✓ | ~92k ✓ |     ~1 767k ✓ |
| 0 9 * * 1-5  |  ~12 345k |       ~445k ✓ |     ~121k ✓ | ~89k ✓ |     ~1 642k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |                croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | --------------------: | --------------: |
| * * * * *    | 44 ns / 56 ns | 4 793 ns / 5 106 ns | 16 467 ns / 20 959 ns | 10 659 ns / 14 166 ns | 591 ns / 641 ns |
| 0 0 1 * *    | 48 ns / 61 ns | 1 395 ns / 1 485 ns |   5 966 ns / 6 718 ns | 10 660 ns / 14 042 ns | 577 ns / 607 ns |
| 0 12 31 * *  | 54 ns / 65 ns | 1 400 ns / 1 479 ns |   6 237 ns / 6 422 ns | 10 466 ns / 13 583 ns | 563 ns / 599 ns |
| */15 * * * * | 78 ns / 92 ns | 3 213 ns / 3 396 ns | 11 502 ns / 14 458 ns | 10 885 ns / 18 166 ns | 627 ns / 676 ns |
| 0 9 * * *    | 46 ns / 58 ns | 2 296 ns / 2 483 ns |   8 702 ns / 8 984 ns | 10 636 ns / 14 834 ns | 579 ns / 652 ns |
| 0 9 15 * 1   | 53 ns / 63 ns | 1 209 ns / 1 330 ns |   5 413 ns / 5 708 ns | 10 920 ns / 16 084 ns | 566 ns / 621 ns |
| 0 9 * * 1-5  | 81 ns / 93 ns | 2 250 ns / 2 332 ns |   8 285 ns / 8 479 ns | 11 199 ns / 12 333 ns | 609 ns / 638 ns |

### Parsing - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~23 591k |       ~205k ✓ |      ~61k ✓ |  ~95k ✓ |     ~1 650k ✓ |
| 0 0 1 * *    |  ~21 534k |       ~713k ✓ |     ~169k ✓ |  ~99k ✓ |     ~1 725k ✓ |
| 0 12 31 * *  |  ~18 654k |       ~727k ✓ |     ~163k ✓ |  ~94k ✓ |     ~1 757k ✓ |
| */15 * * * * |  ~13 213k |       ~309k ✓ |      ~89k ✓ | ~100k ✓ |     ~1 599k ✓ |
| 0 9 * * *    |  ~22 234k |       ~444k ✓ |     ~117k ✓ | ~100k ✓ |     ~1 686k ✓ |
| 0 9 15 * 1   |  ~18 893k |       ~832k ✓ |     ~190k ✓ |  ~99k ✓ |     ~1 808k ✓ |
| 0 9 * * 1-5  |  ~12 445k |       ~443k ✓ |     ~123k ✓ |  ~85k ✓ |     ~1 653k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |                croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | --------------------: | --------------: |
| * * * * *    | 42 ns / 52 ns | 4 888 ns / 5 019 ns | 16 491 ns / 21 167 ns | 10 562 ns / 14 375 ns | 606 ns / 633 ns |
| 0 0 1 * *    | 46 ns / 56 ns | 1 402 ns / 1 512 ns |   5 930 ns / 6 110 ns | 10 074 ns / 10 917 ns | 580 ns / 612 ns |
| 0 12 31 * *  | 54 ns / 66 ns | 1 375 ns / 1 420 ns |   6 149 ns / 6 292 ns | 10 590 ns / 16 416 ns | 569 ns / 592 ns |
| */15 * * * * | 76 ns / 87 ns | 3 233 ns / 3 339 ns | 11 247 ns / 12 458 ns | 10 038 ns / 10 916 ns | 625 ns / 665 ns |
| 0 9 * * *    | 45 ns / 53 ns | 2 252 ns / 2 365 ns |   8 529 ns / 8 834 ns |  9 995 ns / 10 916 ns | 593 ns / 618 ns |
| 0 9 15 * 1   | 53 ns / 62 ns | 1 202 ns / 1 278 ns |   5 273 ns / 5 318 ns | 10 089 ns / 11 292 ns | 553 ns / 577 ns |
| 0 9 * * 1-5  | 80 ns / 90 ns | 2 258 ns / 2 338 ns |   8 124 ns / 8 296 ns | 11 739 ns / 20 500 ns | 605 ns / 630 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case | cron-fast | cron-schedule | cron-parser | croner | cron-validate |
| --------- | --------: | ------------: | ----------: | -----: | ------------: |
| varied    |  ~18 815k |       ~618k ✓ |     ~157k ✓ | ~99k ✓ |     ~1 456k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case |     cron-fast |       cron-schedule |         cron-parser |                croner |   cron-validate |
| --------- | ------------: | ------------------: | ------------------: | --------------------: | --------------: |
| varied    | 53 ns / 62 ns | 1 619 ns / 1 743 ns | 6 355 ns / 6 540 ns | 10 105 ns / 12 959 ns | 687 ns / 719 ns |
