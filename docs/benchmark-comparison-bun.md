# Benchmark

> Tested with bun v1.4.2, cron-fast v3.18.0, croner v11.2.1, cron-parser v5.12.0, cron-schedule v8.0.1, cron-validate v1.5.3
> Tested on MacBook M1 pro

## Performance Benchmarks

Powered by mitata.

### Next Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~11 264k    | baseline      |
| cron-schedule | ~282k       | 39.9x faster  |
| cron-parser   | ~46k        | 247.3x faster |
| croner        | ~113k       | 99.5x faster  |

### Next 100 Runs Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~175k       | baseline      |
| cron-schedule | ~6k         | 27.7x faster  |
| cron-parser   | ~1k         | 123.9x faster |
| croner        | ~5k         | 36.7x faster  |

### Previous Execution Time

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~10 013k    | baseline      |
| cron-schedule | ~225k       | 44.4x faster  |
| cron-parser   | ~51k        | 196.1x faster |
| croner        | ~109k       | 92.1x faster  |

### Validation

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~27 737k    | baseline      |
| cron-schedule | ~449k       | 61.7x faster  |
| cron-parser   | ~141k       | 197.3x faster |
| croner        | ~142k       | 195.1x faster |
| cron-validate | ~1 267k     | 21.9x faster  |

### Validation Varied Inputs

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~26 887k    | baseline      |
| cron-schedule | ~501k       | 53.7x faster  |
| cron-parser   | ~147k       | 183.0x faster |
| croner        | ~135k       | 199.4x faster |
| cron-validate | ~906k       | 29.7x faster  |

### Parsing

| Library       | Avg ops/sec | vs cron-fast  |
| ------------- | ----------- | ------------- |
| **cron-fast** | ~27 402k    | baseline      |
| cron-schedule | ~449k       | 61.0x faster  |
| cron-parser   | ~142k       | 192.8x faster |
| croner        | ~149k       | 184.0x faster |
| cron-validate | ~1 259k     | 21.8x faster  |

Run benchmarks yourself: `pnpm bench:bun`

## Detailed Per-Test Results

### Next Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner |
| ------------ | --------: | ------------: | ----------: | ------: |
| * * * * *    |  ~15 031k |       ~139k ✓ |      ~38k ✓ | ~112k ✓ |
| 0 0 1 * *    |  ~10 466k |       ~362k ✓ |      ~23k ✓ | ~117k ✓ |
| 0 12 31 * *  |   ~9 981k |       ~365k ✓ |      ~10k ✓ | ~108k ✓ |
| */15 * * * * |  ~11 025k |       ~187k ✓ |      ~77k ✓ | ~122k ✓ |
| 0 9 * * *    |  ~15 638k |       ~283k ✓ |      ~59k ✓ | ~124k ✓ |
| 0 9 15 * 1   |   ~8 567k |       ~373k ✓ |      ~49k ✓ | ~112k ✓ |
| 0 9 * * 1-5  |   ~8 142k |       ~267k ✓ |      ~62k ✓ |  ~97k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next Execution - Latency (mean / p99)

| Test Case    |       cron-fast |        cron-schedule |             cron-parser |                croner |
| ------------ | --------------: | -------------------: | ----------------------: | --------------------: |
| * * * * *    |  67 ns / 100 ns | 7 177 ns / 12 917 ns |   26 375 ns / 54 292 ns |  8 950 ns / 16 125 ns |
| 0 0 1 * *    |  96 ns / 128 ns |  2 763 ns / 3 060 ns |   42 928 ns / 76 083 ns |   8 512 ns / 8 977 ns |
| 0 12 31 * *  | 100 ns / 127 ns |  2 738 ns / 2 912 ns | 101 782 ns / 177 458 ns |   9 217 ns / 9 394 ns |
| */15 * * * * |  91 ns / 184 ns |  5 355 ns / 5 474 ns |   12 944 ns / 13 232 ns |   8 202 ns / 8 400 ns |
| 0 9 * * *    |   64 ns / 93 ns |  3 538 ns / 3 648 ns |   16 832 ns / 17 163 ns |   8 087 ns / 8 537 ns |
| 0 9 15 * 1   | 117 ns / 157 ns |  2 679 ns / 2 847 ns |   20 313 ns / 32 834 ns |   8 906 ns / 9 438 ns |
| 0 9 * * 1-5  | 123 ns / 208 ns |  3 751 ns / 3 918 ns |   16 153 ns / 16 349 ns | 10 308 ns / 11 165 ns |

### Next 100 Runs - Throughput (ops/sec)

| Test Case   | cron-fast | cron-schedule | cron-parser | croner |
| ----------- | --------: | ------------: | ----------: | -----: |
| * * * * *   |     ~201k |         ~5k ✓ |       ~2k ✓ |  ~6k ✓ |
| 0 9 * * 1-5 |     ~149k |         ~8k ✓ |       ~1k ✓ |  ~4k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Next 100 Runs - Latency (mean / p99)

| Test Case   |           cron-fast |           cron-schedule |                 cron-parser |                  croner |
| ----------- | ------------------: | ----------------------: | --------------------------: | ----------------------: |
| * * * * *   | 4 967 ns / 5 070 ns | 220 867 ns / 416 000 ns |     460 181 ns / 978 917 ns | 178 376 ns / 238 250 ns |
| 0 9 * * 1-5 | 6 693 ns / 6 887 ns | 123 134 ns / 176 625 ns | 1 520 009 ns / 2 231 083 ns | 253 732 ns / 328 334 ns |

### Previous Execution - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner |
| ------------ | --------: | ------------: | ----------: | ------: |
| * * * * *    |  ~11 740k |       ~140k ✓ |      ~41k ✓ | ~109k ✓ |
| 0 0 1 * *    |   ~9 404k |       ~264k ✓ |      ~21k ✓ | ~106k ✓ |
| 0 12 31 * *  |   ~9 658k |       ~268k ✓ |      ~21k ✓ | ~105k ✓ |
| */15 * * * * |   ~8 953k |       ~184k ✓ |      ~53k ✓ | ~112k ✓ |
| 0 9 * * *    |  ~13 122k |       ~221k ✓ |      ~63k ✓ | ~113k ✓ |
| 0 9 15 * 1   |   ~9 457k |       ~289k ✓ |      ~90k ✓ | ~114k ✓ |
| 0 9 * * 1-5  |   ~7 760k |       ~212k ✓ |      ~68k ✓ | ~101k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Previous Execution - Latency (mean / p99)

| Test Case    |       cron-fast |       cron-schedule |           cron-parser |               croner |
| ------------ | --------------: | ------------------: | --------------------: | -------------------: |
| * * * * *    |  85 ns / 137 ns | 7 162 ns / 7 410 ns | 24 245 ns / 24 721 ns | 9 153 ns / 20 875 ns |
| 0 0 1 * *    | 106 ns / 134 ns | 3 786 ns / 3 958 ns | 46 713 ns / 83 458 ns | 9 424 ns / 10 093 ns |
| 0 12 31 * *  | 104 ns / 127 ns | 3 729 ns / 3 909 ns | 47 557 ns / 49 440 ns | 9 515 ns / 10 265 ns |
| */15 * * * * | 112 ns / 143 ns | 5 431 ns / 5 600 ns | 18 790 ns / 19 226 ns | 8 901 ns / 10 006 ns |
| 0 9 * * *    |   76 ns / 93 ns | 4 531 ns / 4 801 ns | 15 952 ns / 16 318 ns |  8 829 ns / 9 788 ns |
| 0 9 15 * 1   | 106 ns / 134 ns | 3 459 ns / 3 660 ns | 11 171 ns / 11 323 ns |  8 809 ns / 9 727 ns |
| 0 9 * * 1-5  | 129 ns / 154 ns | 4 722 ns / 5 018 ns | 14 630 ns / 14 831 ns | 9 869 ns / 10 611 ns |

### Validation - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~34 504k |       ~215k ✓ |      ~55k ✓ | ~138k ✓ |     ~1 214k ✓ |
| 0 0 1 * *    |  ~32 703k |       ~576k ✓ |     ~175k ✓ | ~146k ✓ |     ~1 273k ✓ |
| 0 12 31 * *  |  ~28 354k |       ~590k ✓ |     ~184k ✓ | ~146k ✓ |     ~1 233k ✓ |
| */15 * * * * |  ~18 793k |       ~300k ✓ |      ~94k ✓ | ~148k ✓ |     ~1 317k ✓ |
| 0 9 * * *    |  ~32 247k |       ~398k ✓ |     ~124k ✓ | ~149k ✓ |     ~1 305k ✓ |
| 0 9 15 * 1   |  ~29 991k |       ~675k ✓ |     ~221k ✓ | ~142k ✓ |     ~1 257k ✓ |
| 0 9 * * 1-5  |  ~17 566k |       ~391k ✓ |     ~130k ✓ | ~124k ✓ |     ~1 270k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |              croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | ------------------: | --------------: |
| * * * * *    | 29 ns / 37 ns | 4 653 ns / 4 837 ns | 18 078 ns / 18 878 ns | 7 225 ns / 8 750 ns | 824 ns / 930 ns |
| 0 0 1 * *    | 31 ns / 41 ns | 1 736 ns / 2 065 ns |   5 718 ns / 5 848 ns | 6 838 ns / 8 186 ns | 786 ns / 906 ns |
| 0 12 31 * *  | 35 ns / 44 ns | 1 694 ns / 1 996 ns |   5 426 ns / 5 629 ns | 6 832 ns / 7 935 ns | 811 ns / 923 ns |
| */15 * * * * | 53 ns / 68 ns | 3 331 ns / 3 481 ns | 10 631 ns / 10 771 ns | 6 741 ns / 7 953 ns | 759 ns / 875 ns |
| 0 9 * * *    | 31 ns / 44 ns | 2 511 ns / 2 731 ns |   8 055 ns / 8 184 ns | 6 699 ns / 7 950 ns | 766 ns / 863 ns |
| 0 9 15 * 1   | 33 ns / 42 ns | 1 482 ns / 1 789 ns |   4 516 ns / 4 661 ns | 7 025 ns / 8 763 ns | 796 ns / 906 ns |
| 0 9 * * 1-5  | 57 ns / 69 ns | 2 555 ns / 2 801 ns |   7 692 ns / 7 786 ns | 8 066 ns / 9 252 ns | 787 ns / 876 ns |

### Parsing - Throughput (ops/sec)

| Test Case    | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| ------------ | --------: | ------------: | ----------: | ------: | ------------: |
| * * * * *    |  ~33 177k |       ~216k ✓ |      ~57k ✓ | ~156k ✓ |     ~1 223k ✓ |
| 0 0 1 * *    |  ~30 689k |       ~586k ✓ |     ~185k ✓ | ~153k ✓ |     ~1 281k ✓ |
| 0 12 31 * *  |  ~28 806k |       ~586k ✓ |     ~186k ✓ | ~152k ✓ |     ~1 264k ✓ |
| */15 * * * * |  ~18 717k |       ~301k ✓ |      ~92k ✓ | ~149k ✓ |     ~1 312k ✓ |
| 0 9 * * *    |  ~32 811k |       ~394k ✓ |     ~124k ✓ | ~153k ✓ |     ~1 255k ✓ |
| 0 9 15 * 1   |  ~30 064k |       ~670k ✓ |     ~218k ✓ | ~148k ✓ |     ~1 240k ✓ |
| 0 9 * * 1-5  |  ~17 552k |       ~393k ✓ |     ~133k ✓ | ~132k ✓ |     ~1 241k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Parsing - Latency (mean / p99)

| Test Case    |     cron-fast |       cron-schedule |           cron-parser |              croner |   cron-validate |
| ------------ | ------------: | ------------------: | --------------------: | ------------------: | --------------: |
| * * * * *    | 30 ns / 40 ns | 4 624 ns / 4 790 ns | 17 441 ns / 17 666 ns | 6 417 ns / 8 177 ns | 818 ns / 917 ns |
| 0 0 1 * *    | 33 ns / 46 ns | 1 706 ns / 2 016 ns |   5 405 ns / 5 766 ns | 6 531 ns / 7 164 ns | 781 ns / 887 ns |
| 0 12 31 * *  | 35 ns / 44 ns | 1 707 ns / 2 051 ns |   5 363 ns / 5 538 ns | 6 577 ns / 7 206 ns | 791 ns / 903 ns |
| */15 * * * * | 53 ns / 68 ns | 3 324 ns / 3 523 ns | 10 901 ns / 10 999 ns | 6 732 ns / 7 811 ns | 762 ns / 888 ns |
| 0 9 * * *    | 30 ns / 38 ns | 2 537 ns / 2 825 ns |   8 091 ns / 8 266 ns | 6 533 ns / 7 348 ns | 797 ns / 900 ns |
| 0 9 15 * 1   | 33 ns / 43 ns | 1 492 ns / 1 830 ns |   4 595 ns / 4 726 ns | 6 747 ns / 7 567 ns | 807 ns / 918 ns |
| 0 9 * * 1-5  | 57 ns / 72 ns | 2 541 ns / 2 817 ns |   7 521 ns / 7 645 ns | 7 603 ns / 8 146 ns | 806 ns / 908 ns |

### Validation Varied Inputs - Throughput (ops/sec)

| Test Case | cron-fast | cron-schedule | cron-parser |  croner | cron-validate |
| --------- | --------: | ------------: | ----------: | ------: | ------------: |
| varied    |  ~26 887k |       ~501k ✓ |     ~147k ✓ | ~135k ✓ |       ~906k ✓ |

✓ = cron-fast is faster (≥10% faster) | ✗ = cron-fast is slower (≥10% slower)

### Validation Varied Inputs - Latency (mean / p99)

| Test Case |     cron-fast |       cron-schedule |          cron-parser |               croner |       cron-validate |
| --------- | ------------: | ------------------: | -------------------: | -------------------: | ------------------: |
| varied    | 37 ns / 61 ns | 1 998 ns / 2 469 ns | 6 808 ns / 15 833 ns | 7 417 ns / 16 042 ns | 1 104 ns / 2 958 ns |
