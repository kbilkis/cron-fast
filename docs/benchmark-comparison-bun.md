# Benchmark

> Tested with bun v1.4.2, cron-fast v3.17.0, croner v11.1.0, cron-parser v5.10.7, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by mitata.

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~7 608k     | baseline      |
| cron-schedule | ~274k       | 27.8x faster  |
| cron-parser   | ~43k        | 175.5x faster |
| croner        | ~102k       | 74.3x faster  |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast |
| ------------- | ----------- | ------------ |
| **cron-fast** | ~117k       | baseline     |
| cron-schedule | ~6k         | 19.1x faster |
| cron-parser   | ~1k         | 85.8x faster |
| croner        | ~3k         | 36.8x faster |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~7 257k     | baseline      |
| cron-schedule | ~228k       | 31.8x faster  |
| cron-parser   | ~50k        | 146.4x faster |
| croner        | ~102k       | 71.0x faster  |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~27 715k    | baseline      |
| cron-schedule | ~452k       | 61.3x faster  |
| cron-parser   | ~149k       | 185.6x faster |
| croner        | ~142k       | 195.1x faster |
| cron-validate | ~1 243k     | 22.3x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~26 055k    | baseline      |
| cron-schedule | ~420k       | 62.1x faster  |
| cron-parser   | ~170k       | 153.4x faster |
| croner        | ~137k       | 190.5x faster |
| cron-validate | ~885k       | 29.4x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~26 988k    | baseline      |
| cron-schedule | ~451k       | 59.9x faster  |
| cron-parser   | ~146k       | 184.9x faster |
| croner        | ~143k       | 189.2x faster |
| cron-validate | ~1 249k     | 21.6x faster  |

Run benchmarks yourself: `pnpm bench:bun`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner |
| ------------ | --------: | ------------: | ----------: | ------: |
| * * * * *    |  ~11 397k |       ~127k ✓ |      ~20k ✓ | ~102k ✓ |
| 0 0 1 * *    |   ~7 752k |       ~348k ✓ |      ~23k ✓ | ~112k ✓ |
| 0 12 31 * *  |   ~7 140k |       ~368k ✓ |      ~10k ✓ |  ~93k ✓ |
| */15 * * * * |   ~7 375k |       ~179k ✓ |      ~76k ✓ | ~113k ✓ |
| 0 9 * * *    |   ~7 774k |       ~279k ✓ |      ~61k ✓ | ~119k ✓ |
| 0 9 15 * 1   |   ~5 203k |       ~380k ✓ |      ~52k ✓ |  ~94k ✓ |
| 0 9 * * 1-5  |   ~6 618k |       ~235k ✓ |      ~62k ✓ |  ~84k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    |  88 ns / 170 ns | 7 848 ns / 22 834 ns |  49 362 ns / 335 083 ns |  9 764 ns / 20 000 ns |
| 0 0 1 * *    | 129 ns / 209 ns |  2 877 ns / 3 422 ns |   43 904 ns / 82 250 ns |   8 945 ns / 9 911 ns |
| 0 12 31 * *  | 140 ns / 225 ns |  2 720 ns / 2 874 ns | 103 632 ns / 176 792 ns | 10 756 ns / 11 912 ns |
| */15 * * * * | 136 ns / 245 ns |  5 580 ns / 5 986 ns |   13 154 ns / 13 475 ns |   8 851 ns / 9 646 ns |
| 0 9 * * *    | 129 ns / 234 ns |  3 584 ns / 3 775 ns |   16 462 ns / 16 611 ns |   8 396 ns / 8 534 ns |
| 0 9 15 * 1   | 192 ns / 295 ns |  2 635 ns / 2 933 ns |   19 301 ns / 20 403 ns | 10 642 ns / 10 990 ns |
| 0 9 * * 1-5  | 151 ns / 220 ns |  4 259 ns / 5 068 ns |   16 074 ns / 16 937 ns | 11 910 ns / 12 084 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   | cron-fast | cron-schedule | cron-parser | croner |
| ----------- | --------: | ------------: | ----------: | -----: |
| * * * * *   |     ~152k |         ~5k ✓ |       ~2k ✓ |  ~5k ✓ |
| 0 9 * * 1-5 |      ~83k |         ~8k ✓ |       ~1k ✓ |  ~1k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |             cron-fast |           cron-schedule |                 cron-parser |                  croner |
| ----------- | --------------------: | ----------------------: | --------------------------: | ----------------------: |
| * * * * *   |   6 564 ns / 8 667 ns | 217 230 ns / 287 500 ns |   480 991 ns / 1 064 750 ns | 197 989 ns / 255 042 ns |
| 0 9 * * 1-5 | 12 120 ns / 12 230 ns | 130 509 ns / 219 542 ns | 1 522 537 ns / 2 184 791 ns | 753 814 ns / 904 625 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner |
| ------------ | --------: | ------------: | ----------: | ------: |
| * * * * *    |   ~9 721k |       ~142k ✓ |      ~41k ✓ | ~106k ✓ |
| 0 0 1 * *    |   ~7 492k |       ~277k ✓ |      ~12k ✓ | ~100k ✓ |
| 0 12 31 * *  |   ~6 891k |       ~278k ✓ |      ~11k ✓ |  ~98k ✓ |
| */15 * * * * |   ~6 095k |       ~188k ✓ |      ~57k ✓ | ~108k ✓ |
| 0 9 * * *    |   ~7 388k |       ~215k ✓ |      ~65k ✓ | ~110k ✓ |
| 0 9 15 * 1   |   ~6 936k |       ~285k ✓ |      ~92k ✓ | ~105k ✓ |
| 0 9 * * 1-5  |   ~6 273k |       ~214k ✓ |      ~70k ✓ |  ~87k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |       cron-schedule |            cron-parser |                croner |
| ------------ | --------------: | ------------------: | ---------------------: | --------------------: |
| * * * * *    | 103 ns / 151 ns | 7 018 ns / 7 220 ns |  24 427 ns / 26 831 ns |  9 436 ns / 18 500 ns |
| 0 0 1 * *    | 133 ns / 221 ns | 3 608 ns / 3 910 ns | 85 290 ns / 112 000 ns |  9 959 ns / 11 250 ns |
| 0 12 31 * *  | 145 ns / 173 ns | 3 593 ns / 3 791 ns | 89 531 ns / 137 167 ns | 10 154 ns / 11 425 ns |
| */15 * * * * | 164 ns / 226 ns | 5 330 ns / 5 526 ns |  17 661 ns / 17 903 ns |  9 252 ns / 10 185 ns |
| 0 9 * * *    | 135 ns / 168 ns | 4 659 ns / 4 838 ns |  15 460 ns / 15 649 ns |   9 059 ns / 9 408 ns |
| 0 9 15 * 1   | 144 ns / 245 ns | 3 507 ns / 3 823 ns |  10 883 ns / 11 018 ns |  9 507 ns / 10 823 ns |
| 0 9 * * 1-5  | 159 ns / 208 ns | 4 671 ns / 4 983 ns |  14 274 ns / 14 416 ns | 11 549 ns / 12 592 ns |

### Validation - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~34 038k |       ~214k ✓ |      ~57k ✓ | ~150k ✓ |     ~1 202k ✓ |
| 0 0 1 * *    |  ~32 621k |       ~593k ✓ |     ~189k ✓ | ~144k ✓ |     ~1 167k ✓ |
| 0 12 31 * *  |  ~28 823k |       ~592k ✓ |     ~196k ✓ | ~145k ✓ |     ~1 242k ✓ |
| */15 * * * * |  ~18 512k |       ~304k ✓ |      ~98k ✓ | ~141k ✓ |     ~1 316k ✓ |
| 0 9 * * *    |  ~32 738k |       ~394k ✓ |     ~130k ✓ | ~146k ✓ |     ~1 290k ✓ |
| 0 9 15 * 1   |  ~29 809k |       ~677k ✓ |     ~238k ✓ | ~142k ✓ |     ~1 224k ✓ |
| 0 9 * * 1-5  |  ~17 465k |       ~390k ✓ |     ~137k ✓ | ~125k ✓ |     ~1 257k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |              croner |     cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | ------------------: | ----------------: |
| * * * * *    | 29 ns / 40 ns | 4 669 ns / 4 845 ns | 17 436 ns / 17 573 ns | 6 645 ns / 7 984 ns |   832 ns / 937 ns |
| 0 0 1 * *    | 31 ns / 39 ns | 1 687 ns / 1 991 ns |   5 287 ns / 5 428 ns | 6 934 ns / 8 390 ns | 857 ns / 1 298 ns |
| 0 12 31 * *  | 35 ns / 44 ns | 1 690 ns / 2 015 ns |   5 109 ns / 5 299 ns | 6 879 ns / 8 147 ns |   805 ns / 916 ns |
| */15 * * * * | 54 ns / 68 ns | 3 295 ns / 3 528 ns | 10 217 ns / 10 339 ns | 7 091 ns / 8 575 ns |   760 ns / 874 ns |
| 0 9 * * *    | 31 ns / 45 ns | 2 536 ns / 2 858 ns |   7 670 ns / 7 785 ns | 6 835 ns / 8 548 ns |   775 ns / 876 ns |
| 0 9 15 * 1   | 34 ns / 42 ns | 1 478 ns / 1 846 ns |   4 208 ns / 4 353 ns | 7 031 ns / 8 632 ns |   817 ns / 945 ns |
| 0 9 * * 1-5  | 57 ns / 70 ns | 2 563 ns / 2 810 ns |   7 294 ns / 7 417 ns | 8 008 ns / 9 154 ns |   796 ns / 909 ns |

### Parsing - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~33 274k |       ~218k ✓ |      ~52k ✓ | ~148k ✓ |     ~1 220k ✓ |
| 0 0 1 * *    |  ~30 682k |       ~589k ✓ |     ~190k ✓ | ~147k ✓ |     ~1 298k ✓ |
| 0 12 31 * *  |  ~28 738k |       ~572k ✓ |     ~195k ✓ | ~148k ✓ |     ~1 245k ✓ |
| */15 * * * * |  ~15 896k |       ~303k ✓ |      ~94k ✓ | ~134k ✓ |     ~1 283k ✓ |
| 0 9 * * *    |  ~33 163k |       ~394k ✓ |     ~130k ✓ | ~151k ✓ |     ~1 266k ✓ |
| 0 9 15 * 1   |  ~29 797k |       ~692k ✓ |     ~238k ✓ | ~147k ✓ |     ~1 211k ✓ |
| 0 9 * * 1-5  |  ~17 368k |       ~389k ✓ |     ~123k ✓ | ~122k ✓ |     ~1 219k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |      cron-fast |       cron-schedule |           cron-parser |              croner |   cron-validate |
| ------------ | -------------: | ------------------: | --------------------: | ------------------: | --------------: |
| * * * * *    |  30 ns / 38 ns | 4 595 ns / 4 750 ns | 19 251 ns / 18 085 ns | 6 755 ns / 8 063 ns | 819 ns / 925 ns |
| 0 0 1 * *    |  33 ns / 54 ns | 1 697 ns / 2 054 ns |   5 273 ns / 5 475 ns | 6 784 ns / 7 592 ns | 770 ns / 865 ns |
| 0 12 31 * *  |  35 ns / 43 ns | 1 749 ns / 2 235 ns |   5 120 ns / 5 653 ns | 6 735 ns / 7 505 ns | 803 ns / 929 ns |
| */15 * * * * | 63 ns / 197 ns | 3 304 ns / 3 553 ns | 10 625 ns / 10 741 ns | 7 474 ns / 8 648 ns | 780 ns / 914 ns |
| 0 9 * * *    |  30 ns / 36 ns | 2 540 ns / 2 849 ns |   7 696 ns / 7 850 ns | 6 618 ns / 7 302 ns | 790 ns / 903 ns |
| 0 9 15 * 1   |  34 ns / 42 ns | 1 445 ns / 1 775 ns |   4 206 ns / 4 352 ns | 6 790 ns / 7 747 ns | 826 ns / 995 ns |
| 0 9 * * 1-5  |  58 ns / 81 ns | 2 569 ns / 2 847 ns |   8 119 ns / 8 967 ns | 8 178 ns / 9 488 ns | 820 ns / 971 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| --------- | --------: | ------------: | ----------: | ------: | ------------: |
| varied    |  ~26 055k |       ~420k ✓ |     ~170k ✓ | ~137k ✓ |       ~885k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case |     cron-fast |       cron-schedule |          cron-parser |               croner |       cron-validate |
| --------- | ------------: | ------------------: | -------------------: | -------------------: | ------------------: |
| varied    | 38 ns / 76 ns | 2 382 ns / 5 958 ns | 5 887 ns / 11 000 ns | 7 310 ns / 15 333 ns | 1 129 ns / 2 875 ns |
