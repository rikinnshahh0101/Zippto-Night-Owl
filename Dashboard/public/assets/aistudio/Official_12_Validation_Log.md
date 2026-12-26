# Official 12 answers: validation log (V1.1)

## Execution status
- Notebook `Official_12_Validation.ipynb` executed top to bottom: **114 assertions passed, 0 failed** (including 24 SQL assertions in `Official_12_Answers.sql`).
- The Python build script `build_official_answers.py` was executed first; its log is `build_log.txt` (all checks passed).
- All 12 answers reconcile: SQL = independent pandas = answer sheet (md, csv) = V3.2.1 reference.

## Environment
- Python 3.12.3 on Linux; duckdb 2.0.1, pandas 3.0.6, numpy 2.5.4, nbformat 5.11.1, nbconvert 7.18.0, ipykernel 7.4.0
- Dependencies: duckdb, pandas, numpy, tabulate (build script); jupyter/nbconvert/ipykernel to run the notebook.

## Input files
- ZIP `zippto_night_owl_v1_1.zip`, sha256 `51695f151f550dbf3268389acac242c2fae7973002977125c353b34df342946e`. Contents (sha256 prefix, data rows):
  - `orders.csv` `edc4f4fe34450a06`, 340,249 rows
  - `customers.csv` `27f8a912c8571584`, 42,000 rows
  - `experiment_assignment.csv` `93f293de82d980d7`, 42,000 rows
  - `stores.csv` `1cb786716e2d85a6`, 28 rows
  - `riders.csv` `08f1467ad0ae74eb`, 240 rows
  - `cost_rider_by_hour.csv` `4f8ba6517b8b0ee5`, 24 rows
  - `cost_sheet.json` `fc6edd8559a59e51`
  - `questions.md` `182127572eda790d`
  - `README.md` `a26302af0458a483`

## Row reconciliation of orders.csv
| Step | Rows |
|---|---|
| raw rows in orders.csv | 340,249 |
| duplicate order rows removed (Q10) | 3,579 |
| duplicate refund records removed (separate) | 123 |
| refund records kept and linked to orders | 10,005 |
| test orders excluded | 900 |
| cancelled orders excluded | 8,661 |
| delivered orders kept (Q1) | 316,981 |

The duplicate-order and duplicate-refund counts are produced by separate queries (`Q10` and `S3`) and never added to each other in any answer.

## Key reconciliations
- City net GMV sums to total net GMV; night + day orders = post-launch delivered orders (173,726).
- Store cost: 16 night-enabled stores x 56 nights x INR 2,300.0 = INR 2,060,800.0 (no zero-order store-nights in this data; a simulation confirms that one would stay in the grid and keep its cost).
- Experiment: 42,000 assigned users (all included as denominators); 8,968 placed a night order.
- Timezone: 102,224 UTC-stamped raw rows are converted to IST (+05:30); leaving them unconverted would change night/day status for 15,484 delivered orders and pre/post-launch status for 171.

## Corrections from the previous answer sheet
- **Q10 corrected.** The previous sheet's headline (3,702) counted every duplicated row of orders.csv, order rows and refund records together. The question asks for duplicate order rows, so the answer is now **3,579** (3,477 delivered and 102 cancelled copies). The **123** duplicate refund records are reported separately as an additional cleaning statistic. The previous figure equalled the corrected answer plus the duplicate refund records.
- No other answer changed (Q1 to Q9, Q11, Q12 verified numerically against the previous sheet and V3.2.1).
- **Packaging:** the previous package listed a second script, `compose_answer_sheet.py`. It was present in that folder but not among the files surfaced in the chat, so it could be mistaken for missing. It is now merged into `build_official_answers.py`; the package has no such dependency.

## Assertions
| # | Assertion | Status | Detail |
|---|---|---|---|
| 1 | raw ZIP present | PASS |  |
| 2 | input file present: orders.csv | PASS |  |
| 3 | input file present: customers.csv | PASS |  |
| 4 | input file present: experiment_assignment.csv | PASS |  |
| 5 | input file present: stores.csv | PASS |  |
| 6 | input file present: riders.csv | PASS |  |
| 7 | input file present: cost_rider_by_hour.csv | PASS |  |
| 8 | input file present: cost_sheet.json | PASS |  |
| 9 | input file present: questions.md | PASS |  |
| 10 | input file present: README.md | PASS |  |
| 11 | 12 official questions in order | PASS |  |
| 12 | SQL file has setup, assertions and Q1..Q12 exactly once | PASS |  |
| 13 | SQL assertion a_city_map | PASS |  |
| 14 | SQL assertion a_store_city | PASS |  |
| 15 | SQL assertion a_utc_flag | PASS |  |
| 16 | SQL assertion a_dup_copies_agree | PASS |  |
| 17 | SQL assertion a_unique_key | PASS |  |
| 18 | SQL assertion a_refund_unique | PASS |  |
| 19 | SQL assertion a_refund_linked | PASS |  |
| 20 | SQL assertion a_refund_le_gmv | PASS |  |
| 21 | SQL assertion a_join_no_loss | PASS |  |
| 22 | SQL assertion a_row_reconciliation | PASS |  |
| 23 | SQL assertion a_valid_records | PASS |  |
| 24 | SQL assertion a_window | PASS |  |
| 25 | SQL assertion a_window_end | PASS |  |
| 26 | SQL assertion a_store_nights | PASS |  |
| 27 | SQL assertion a_store_night_orders | PASS |  |
| 28 | SQL assertion a_night_stores | PASS |  |
| 29 | SQL assertion a_store_cost | PASS |  |
| 30 | SQL assertion a_assignment_unique | PASS |  |
| 31 | SQL assertion a_assignment_fk | PASS |  |
| 32 | SQL assertion a_night_day | PASS |  |
| 33 | SQL assertion a_key_clean | PASS |  |
| 34 | SQL assertion a_key_status | PASS |  |
| 35 | SQL assertion a_no_hidden_dups | PASS |  |
| 36 | SQL assertion a_dup_order_methods | PASS |  |
| 37 | every raw city value maps explicitly | PASS |  |
| 38 | Q1 SQL = pandas | PASS | 316981 |
| 39 | Q2 SQL = pandas, ranking and values | PASS | Bengaluru 32,123,771.74, Mumbai 29,164,027.49, Gurugram 17,017,372.66, Hyderabad 16,815,852.52 |
| 40 | Q3 SQL = pandas | PASS | 16.8904% |
| 41 | Q4 SQL = pandas | PASS |  |
| 42 | Q5 SQL = pandas (own promised minutes) | PASS |  |
| 43 | Q6 SQL = pandas | PASS | night -21.5218, day 97.1743 |
| 44 | Q7 SQL = pandas, all cities | PASS | Hyderabad -52.14, Gurugram -50.65, Mumbai -9.41, Bengaluru -1.77 |
| 45 | Q8 SQL = pandas, numerator and denominator | PASS |  |
| 46 | Q9 SQL = pandas | PASS |  |
| 47 | Q10 SQL = pandas (order rows only) | PASS | 3579 |
| 48 | Q11 SQL = pandas (raw 'Z' suffix) | PASS | 102224 |
| 49 | Q12 SQL = pandas | PASS |  |
| 50 | night post-launch order sets identical (SQL vs pandas) | PASS | 29343 |
| 51 | cleaned delivered order sets identical | PASS | 316981 |
| 52 | Q10 answer = duplicate order rows from the raw file | PASS | 3579 |
| 53 | duplicate refund records reported separately | PASS | 123 |
| 54 | Q10 query excludes refund records (filters status <> REFUNDED and never selects them) | PASS |  |
| 55 | no key mixes refund and order rows | PASS |  |
| 56 | refund keys carry the '-R' suffix, so they cannot collide with order keys | PASS |  |
| 57 | at most two copies of any key | PASS |  |
| 58 | copies agree on every business field after IST and city normalisation | PASS |  |
| 59 | order rows: delivered + cancelled copies = Q10 | PASS | 3477.0 + 102.0 |
| 60 | raw-row reconciliation closes | PASS |  |
| 61 | refund join does not multiply orders | PASS |  |
| 62 | every refund is linked to a delivered, non-test order and refunds match to the paisa | PASS | 3,374,553.45 |
| 63 | Q12 denominators are all assigned users, not users with orders | PASS | 42000 assigned; 8968.0 placed a night order |
| 64 | every customer assigned once and known | PASS |  |
| 65 | Q11 query uses the raw created_at string, not the converted time | PASS |  |
| 66 | Q11 equals raw 'Z' suffix, equals legacy_pos source, includes refund and test rows | PASS |  |
| 67 | night = seconds-of-day below 14,400 (00:00:00 to 03:59:59), identical to hour < 4 | PASS |  |
| 68 | launch boundary: earliest post-launch order is on or after 2026-09-28 00:00 and latest pre-launch order is before it | PASS | 2026-09-28 00:00:28 / 2026-09-27 23:59:27 |
| 69 | data window is 2026-08-03 to 2026-11-22 (16 weeks) | PASS |  |
| 70 | UTC conversion matters (so the boundary test is meaningful) | PASS |  |
| 71 | a store-night with no orders stays in the grid and keeps its INR 2,300 cost (simulation) | PASS | grid 896, cost 2,060,800, zero-order 1 vs 0 |
| 72 | this data has no zero-order store-nights | PASS |  |
| 73 | store cost = enabled stores x nights x cost per store-night | PASS | 16 x 56 x 2300.0 = 2,060,800.0 |
| 74 | CSV columns are exactly the specified nine | PASS |  |
| 75 | CSV question wording and order equal questions.md | PASS |  |
| 76 | Markdown quotes every official question verbatim and in order | PASS |  |
| 77 | Q1: CSV, Markdown and recomputed value agree | PASS | 316,981 |
| 78 | Q2: CSV, Markdown and recomputed value agree | PASS | Bengaluru ₹32,123,771.74; Mumbai ₹29,164,027.49; Gurugram ₹17,017,372.66; Hyderabad ₹16,815,852.52 |
| 79 | Q3: CSV, Markdown and recomputed value agree | PASS | 16.89% |
| 80 | Q4: CSV, Markdown and recomputed value agree | PASS | ₹475.08; ₹575.30 |
| 81 | Q5: CSV, Markdown and recomputed value agree | PASS | 80.31%; 66.58% |
| 82 | Q6: CSV, Markdown and recomputed value agree | PASS | -₹21.52; ₹97.17 |
| 83 | Q7: CSV, Markdown and recomputed value agree | PASS | Hyderabad |
| 84 | Q8: CSV, Markdown and recomputed value agree | PASS | 85.72% |
| 85 | Q9: CSV, Markdown and recomputed value agree | PASS | 2.719%; 1.810% |
| 86 | Q10: CSV, Markdown and recomputed value agree | PASS | 3,579 duplicate order rows |
| 87 | Q11: CSV, Markdown and recomputed value agree | PASS | 102,224 raw rows |
| 88 | Q12: CSV, Markdown and recomputed value agree | PASS | 0.7467; 0.6501; +14.85% |
| 89 | numerator/denominator columns populated for every question | PASS |  |
| 90 | validation_status is PASS for all 12 and was produced by the build | PASS |  |
| 91 | duplicate refund records appear as a separate statistic in the Markdown | PASS |  |
| 92 | no obsolete Q10 total appears in the md, csv, sql or README | PASS |  |
| 93 | Q1 to Q12 SQL contains no hard-coded answer values | PASS |  |
| 94 | build_results.json agrees with the CSV | PASS |  |
| 95 | build script's ZIP is the validated ZIP | PASS |  |
| 96 | previous sheet: Q1 to Q9, Q11 and Q12 unchanged | PASS |  |
| 97 | previous Q10 differs from the corrected answer by exactly the duplicate refund records | PASS |  |
| 98 | V3.2.1 reference agrees: Q1 | PASS | 316981.0000 vs 316981 |
| 99 | V3.2.1 reference agrees: Q3 | PASS | 16.8904 vs 16.8904 |
| 100 | V3.2.1 reference agrees: Q4 night | PASS | 475.0800 vs 475.08 |
| 101 | V3.2.1 reference agrees: Q4 day | PASS | 575.3000 vs 575.3 |
| 102 | V3.2.1 reference agrees: Q5 night | PASS | 80.3100 vs 80.31 |
| 103 | V3.2.1 reference agrees: Q5 day | PASS | 66.5800 vs 66.58 |
| 104 | V3.2.1 reference agrees: Q6 night | PASS | -21.5200 vs -21.52 |
| 105 | V3.2.1 reference agrees: Q6 day | PASS | 97.1700 vs 97.17 |
| 106 | V3.2.1 reference agrees: Q7 Hyderabad | PASS | -52.1400 vs -52.14 |
| 107 | V3.2.1 reference agrees: Q8 | PASS | 85.7200 vs 85.72 |
| 108 | V3.2.1 reference agrees: Q9 night | PASS | 2.7190 vs 2.719 |
| 109 | V3.2.1 reference agrees: Q9 day | PASS | 1.8100 vs 1.81 |
| 110 | V3.2.1 reference agrees: Q11 | PASS | 102224.0000 vs 102224 |
| 111 | V3.2.1 reference agrees: Q12 lift | PASS | 14.8500 vs 14.85 |
| 112 | V3.2.1 reference agrees: net GMV by city | PASS |  |
| 113 | V3.2.1 reference agrees: duplicate order rows plus duplicate refund records equal the total duplicate rows of the earlier cleaning | PASS |  |
| 114 | V3.2.1 execution log records the official-answer assertions as passed | PASS | 12 official-answer assertions |

## Remaining limitations
- Validation of the cost definitions rests on the supplied `cost_sheet.json` and `cost_rider_by_hour.csv`; their business correctness is not independently verifiable.
- No store-night in this data had zero orders, so Q6 and Q7 are unaffected by their inclusion; inclusion is tested by simulation only.
- Q6 and Q7 exclude refunds (the official definition does not include them) and charge no day store cost (none is defined).
- Q5 compares each order with its own promise (night 15 minutes, day 10); the percentages are therefore measured against different promises.
- Q7: Hyderabad and Gurugram differ by about INR 1.49 per order.
- The V3.2.1 comparison uses values recorded in its own assertions and execution log; it is a consistency check, not an independent source.
- Questions are quoted from `questions.md` including its markdown emphasis.