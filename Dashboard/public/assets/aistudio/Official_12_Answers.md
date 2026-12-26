# Zippto Night Owl: official 12-question answer sheet (V1.1)

India AI Open Round 2. Questions are quoted exactly from the original `questions.md`, in the original order. Answers are computed by the DuckDB SQL in `Official_12_Answers.sql` on tables cleaned from the raw files, and independently re-derived in pandas.

## Definitions (from `questions.md`)
- **Night** = orders placed between 00:00 and 04:00 IST (hours 0 to 3); everything else is day.
- **Since launch** = orders placed on or after 28 September 2026 00:00 IST (weeks 9 to 16; 56 nights).
- **Cleaned data** = delivered orders only; duplicates, test orders and city spellings fixed; timestamps in IST; refunds are separate negative rows linked by `order_id`.
- **Costs** from `cost_sheet.json` (22% margin on goods, INR 7 packaging, INR 2,300 per night-enabled store per night) and `cost_rider_by_hour.csv`.

## Final answer summary

| # | Official question | Final answer | Unit |
|---|---|---|---|
| 1 | How many **delivered orders** are there after cleaning (all 16 weeks)? | 316,981 delivered orders | orders (count) |
| 2 | What is the **net GMV** (GMV minus refunds) by city since launch? Rank the cities. | 1. Bengaluru ₹32,123,771.74; 2. Mumbai ₹29,164,027.49; 3. Gurugram ₹17,017,372.66; 4. Hyderabad ₹16,815,852.52 | INR (net GMV since launch), ranked high to low |
| 3 | What **share of orders** since launch are night orders (%)? | 16.89% | % of delivered orders since launch |
| 4 | What is the **average order value** (GMV) of night orders and of day orders since launch? | Night ₹475.08; day ₹575.30 | INR per delivered order (GMV) |
| 5 | What is the **on-time %** (delivered within the promised minutes) for night and for day orders since launch? | Night 80.31%; day 66.58% | % of delivered orders |
| 6 | What is the **contribution margin per order** for night and for day orders since launch (net revenue after discounts, minus rider cost, packaging and night store cost, including store-nights with no orders)? | Night -₹21.52 per order; day ₹97.17 per order | INR per delivered order |
| 7 | Which **city** has the most negative contribution margin per night order? | Hyderabad (-₹52.14 per night order) | city; INR per night order |
| 8 | What is the **night repeat rate**: of customers with at least one night order since launch, what % placed 2 or more? | 85.72% | % of night customers |
| 9 | What is the **refund rate** (refunded GMV as % of GMV) for night and for day orders since launch? | Night 2.719%; day 1.810% | % of GMV |
| 10 | How many **duplicate order rows** did you remove? | 3,579 duplicate order rows | rows (count) |
| 11 | How many **raw rows** have timestamps stamped in UTC? | 102,224 raw rows | rows (count) |
| 12 | Experiment: how many **night orders per assigned user** did the free-delivery group and the control group place since launch, and what is the % lift? | Free-delivery 0.7467 vs control 0.6501 night orders per assigned user; lift +14.85% | night orders per assigned user; % lift |

**Additional cleaning statistic (not an answer to Q10):** 123 duplicate refund records were removed separately from the 3,579 duplicate order rows.

## Q1. How many **delivered orders** are there after cleaning (all 16 weeks)?

**Final answer:** 316,981 delivered orders

**Unit:** orders (count)

**Numerator:** 316,981 distinct delivered, non-test order_ids

**Denominator:** not applicable (a count)

**Calculation:** Distinct order_id after IST conversion and de-duplication, status DELIVERED, is_test excluded; cancelled orders and refund rows are not orders.

**Explanation:** Counts delivered orders only. Duplicate copies keep one row per order_id (IST-native copy preferred). Delivered records were validated: positive GMV, delivery and promise minutes present, discount within GMV.

**Source table(s):** clean_orders

**SQL reference:** Official_12_Answers.sql, section Q1

**Query result:**

| delivered_orders_after_cleaning   |
|:----------------------------------|
| 316,981                           |

**SQL (exact text executed):**

```sql
SELECT COUNT(DISTINCT order_id) AS delivered_orders_after_cleaning FROM clean_orders;
```

**Qualification:** Test orders (is_test, which coincides with customer C_TEST_QA) and cancelled orders are excluded.

**Validation status:** PASS: SQL = independent pandas

## Q2. What is the **net GMV** (GMV minus refunds) by city since launch? Rank the cities.

**Final answer:** 1. Bengaluru ₹32,123,771.74; 2. Mumbai ₹29,164,027.49; 3. Gurugram ₹17,017,372.66; 4. Hyderabad ₹16,815,852.52

**Unit:** INR (net GMV since launch), ranked high to low

**Numerator:** Bengaluru: GMV ₹32,768,928.70 minus refunds ₹645,156.96; Mumbai: GMV ₹29,750,190.00 minus refunds ₹586,162.51; Gurugram: GMV ₹17,351,666.92 minus refunds ₹334,294.26; Hyderabad: GMV ₹17,133,019.82 minus refunds ₹317,167.30

**Denominator:** not applicable (sums); total net GMV ₹95,121,024.41

**Calculation:** Net GMV = GMV minus refunded GMV, since launch (order placed on or after 2026-09-28 00:00 IST). Each refund row is linked to its original order by removing the '-R' suffix, summed to one row per order, and attributed to that order's city and date.

**Explanation:** GMV is before discounts. City spellings are mapped with an explicit dictionary that fails on any unknown value.

**Source table(s):** clean_orders (gmv, refund_gmv, city, is_post_launch), refunds_by_order

**SQL reference:** Official_12_Answers.sql, section Q2

**Query result:**

| rank   | city      | orders   | gmv           | refunds    | net_gmv       |
|:-------|:----------|:---------|:--------------|:-----------|:--------------|
| 1      | Bengaluru | 58,749   | 32,768,928.70 | 645,156.96 | 32,123,771.74 |
| 2      | Mumbai    | 53,326   | 29,750,190.00 | 586,162.51 | 29,164,027.49 |
| 3      | Gurugram  | 31,009   | 17,351,666.92 | 334,294.26 | 17,017,372.66 |
| 4      | Hyderabad | 30,642   | 17,133,019.82 | 317,167.30 | 16,815,852.52 |

**SQL (exact text executed):**

```sql
WITH by_city AS (
  SELECT city, COUNT(*) AS orders, SUM(gmv) AS gmv, SUM(refund_gmv) AS refunds, SUM(gmv - refund_gmv) AS net_gmv
  FROM clean_orders WHERE is_post_launch GROUP BY city)
SELECT RANK() OVER (ORDER BY net_gmv DESC) AS rank, city, orders, ROUND(gmv, 2) AS gmv, ROUND(refunds, 2) AS refunds, ROUND(net_gmv, 2) AS net_gmv
FROM by_city ORDER BY rank;
```

**Qualification:** Refunds follow the original order's date. Dating them by the refund row would change each city by at most ₹3,882.99 and not the ranking (supplementary query S1).

**Validation status:** PASS: SQL = independent pandas

## Q3. What **share of orders** since launch are night orders (%)?

**Final answer:** 16.89%

**Unit:** % of delivered orders since launch

**Numerator:** 29,343 night delivered orders

**Denominator:** 173,726 delivered orders since launch (night + day)

**Calculation:** Night = placed 00:00:00 to 03:59:59 IST. Share = night delivered orders / all delivered orders since launch.

**Explanation:** Exact value 16.8904%.

**Source table(s):** clean_orders (is_night, is_post_launch)

**SQL reference:** Official_12_Answers.sql, section Q3

**Query result:**

| night_orders   | all_delivered_orders_since_launch   | night_share_pct   |
|:---------------|:------------------------------------|:------------------|
| 29,343         | 173,726                             | 16.89             |

**SQL (exact text executed):**

```sql
SELECT SUM(is_night::INT) AS night_orders, COUNT(*) AS all_delivered_orders_since_launch,
       ROUND(100.0 * SUM(is_night::INT) / NULLIF(COUNT(*), 0), 4) AS night_share_pct
FROM clean_orders WHERE is_post_launch;
```

**Qualification:** The share does not show whether night orders are additional to daytime orders.

**Validation status:** PASS: SQL = independent pandas

## Q4. What is the **average order value** (GMV) of night orders and of day orders since launch?

**Final answer:** Night ₹475.08; day ₹575.30

**Unit:** INR per delivered order (GMV)

**Numerator:** night GMV ₹13,940,154.26; day GMV ₹83,063,651.18

**Denominator:** night 29,343 orders; day 144,383 orders

**Calculation:** Average GMV per delivered order since launch, separately for night and day; GMV before discounts and refunds.

**Explanation:** Not net revenue and not contribution.

**Source table(s):** clean_orders (gmv, is_night, is_post_launch)

**SQL reference:** Official_12_Answers.sql, section Q4

**Query result:**

| daypart   | orders   | total_gmv     | average_order_value   |
|:----------|:---------|:--------------|:----------------------|
| night     | 29,343   | 13,940,154.26 | 475.08                |
| day       | 144,383  | 83,063,651.18 | 575.30                |

**SQL (exact text executed):**

```sql
SELECT CASE WHEN is_night THEN 'night' ELSE 'day' END AS daypart, COUNT(*) AS orders, ROUND(SUM(gmv), 2) AS total_gmv,
       ROUND(SUM(gmv) / NULLIF(COUNT(*), 0), 2) AS average_order_value
FROM clean_orders WHERE is_post_launch GROUP BY is_night ORDER BY is_night DESC;
```

**Qualification:** Descriptive; night baskets are smaller.

**Validation status:** PASS: SQL = independent pandas

## Q5. What is the **on-time %** (delivered within the promised minutes) for night and for day orders since launch?

**Final answer:** Night 80.31%; day 66.58%

**Unit:** % of delivered orders

**Numerator:** night 23,566 on time; day 96,136 on time

**Denominator:** night 29,343 orders (promise 15 min); day 144,383 orders (promise 10 min)

**Calculation:** On time = delivered_minutes <= promised_minutes of the same order; delivered orders since launch.

**Explanation:** Official metric as defined.

**Source table(s):** clean_orders (delivered_minutes, promised_minutes, is_night)

**SQL reference:** Official_12_Answers.sql, section Q5

**Query result:**

| daypart   | orders   | on_time_orders   | on_time_pct   | promised_minutes_min   | promised_minutes_max   |
|:----------|:---------|:-----------------|:--------------|:-----------------------|:-----------------------|
| night     | 29,343   | 23,566           | 80.31         | 15                     | 15                     |
| day       | 144,383  | 96,136           | 66.58         | 10                     | 10                     |

**SQL (exact text executed):**

```sql
SELECT CASE WHEN is_night THEN 'night' ELSE 'day' END AS daypart, COUNT(*) AS orders,
       SUM((delivered_minutes <= promised_minutes)::INT) AS on_time_orders,
       ROUND(100.0 * SUM((delivered_minutes <= promised_minutes)::INT) / NULLIF(COUNT(*), 0), 2) AS on_time_pct,
       MIN(promised_minutes) AS promised_minutes_min, MAX(promised_minutes) AS promised_minutes_max
FROM clean_orders WHERE is_post_launch GROUP BY is_night ORDER BY is_night DESC;
```

**Qualification:** The promise windows differ (night 15 minutes, day 10), so the two percentages are measured against different promises.

**Validation status:** PASS: SQL = independent pandas

## Q6. What is the **contribution margin per order** for night and for day orders since launch (net revenue after discounts, minus rider cost, packaging and night store cost, including store-nights with no orders)?

**Final answer:** Night -₹21.52 per order; day ₹97.17 per order

**Unit:** INR per delivered order

**Numerator:** night: contribution before store cost ₹1,429,286.57 minus night store cost ₹2,060,800.00 = -₹631,513.43; day: contribution ₹14,030,313.76

**Denominator:** night 29,343 orders (store cost over 896 store-nights, 0 with no orders); day 144,383 orders

**Calculation:** Net revenue = 22% x (GMV - discount) + delivery fee; contribution before store cost = net revenue - rider cost (by IST hour) - INR 7 packaging. Night store cost = INR 2,300 x every night-enabled store x every night since launch. Night contribution per order = (contribution before store cost - total store cost) / night orders.

**Explanation:** Night before store cost ₹48.71 per order; store cost ₹70.23 per order. The store-night grid is built from the store list and a date series, so store-nights with no orders are charged: 16 stores x 56 nights x ₹2,300.00 = ₹2,060,800.00.

**Source table(s):** clean_orders; store_nights; cost_sheet.json; cost_rider_by_hour.csv

**SQL reference:** Official_12_Answers.sql, section Q6

**Query result:**

| daypart   | orders   | net_revenue   | rider_cost   | packaging_cost   | contribution_before_store   | store_nights_charged   | zero_order_store_nights   | night_store_cost   | contribution_per_order_before_store   | contribution_per_order_after_store   |
|:----------|:---------|:--------------|:-------------|:-----------------|:----------------------------|:-----------------------|:--------------------------|:-------------------|:--------------------------------------|:-------------------------------------|
| night     | 29,343   | 3,336,581.57  | 1,701,894.00 | 205,401.00       | 1,429,286.57                | 896                    | 0                         | 2,060,800.00       | 48.71                                 | -21.52                               |
| day       | 144,383  | 20,067,264.76 | 5,026,270.00 | 1,010,681.00     | 14,030,313.76               | 0                      | 0                         | 0.00               | 97.17                                 | 97.17                                |

**SQL (exact text executed):**

```sql
WITH agg AS (
  SELECT is_night, COUNT(*) AS orders, SUM(net_revenue) AS net_revenue, SUM(rider_cost) AS rider_cost, SUM(packaging_cost) AS packaging_cost, SUM(contribution_before_store) AS contribution_before_store
  FROM clean_orders WHERE is_post_launch GROUP BY is_night),
store AS (SELECT COUNT(*) AS store_nights, SUM((night_orders = 0)::INT) AS zero_order_store_nights, SUM(store_night_cost) AS store_cost FROM store_nights)
SELECT CASE WHEN a.is_night THEN 'night' ELSE 'day' END AS daypart, a.orders,
       ROUND(a.net_revenue, 2) AS net_revenue, ROUND(a.rider_cost, 2) AS rider_cost, ROUND(a.packaging_cost, 2) AS packaging_cost,
       ROUND(a.contribution_before_store, 2) AS contribution_before_store,
       CASE WHEN a.is_night THEN s.store_nights ELSE 0 END AS store_nights_charged,
       CASE WHEN a.is_night THEN s.zero_order_store_nights ELSE 0 END AS zero_order_store_nights,
       CASE WHEN a.is_night THEN s.store_cost ELSE 0 END AS night_store_cost,
       ROUND(a.contribution_before_store / NULLIF(a.orders, 0), 2) AS contribution_per_order_before_store,
       ROUND((a.contribution_before_store - CASE WHEN a.is_night THEN s.store_cost ELSE 0 END) / NULLIF(a.orders, 0), 2) AS contribution_per_order_after_store
FROM agg a CROSS JOIN store s ORDER BY a.is_night DESC;
```

**Qualification:** Refunds are not deducted because the official definition does not include them. No day store cost is defined, so day and night are not like-for-like. In this data no store-night had zero orders, so including them does not change the value.

**Validation status:** PASS: SQL = independent pandas

## Q7. Which **city** has the most negative contribution margin per night order?

**Final answer:** Hyderabad (-₹52.14 per night order)

**Unit:** city; INR per night order

**Numerator:** Hyderabad: ₹251,303.83 before store cost minus ₹515,200.00 store cost; Gurugram: ₹249,820.05 before store cost minus ₹515,200.00 store cost; Mumbai: ₹430,778.42 before store cost minus ₹515,200.00 store cost; Bengaluru: ₹497,384.28 before store cost minus ₹515,200.00 store cost

**Denominator:** Hyderabad: 5,061 night orders (224 store-nights); Gurugram: 5,239 night orders (224 store-nights); Mumbai: 8,973 night orders (224 store-nights); Bengaluru: 10,070 night orders (224 store-nights)

**Calculation:** Per city: (night contribution before store cost since launch - the city's night store cost over all its enabled store-nights) / the city's night orders; ranked worst first.

**Explanation:** Hyderabad -₹52.14; Gurugram -₹50.65; Mumbai -₹9.41; Bengaluru -₹1.77

**Source table(s):** clean_orders; store_nights

**SQL reference:** Official_12_Answers.sql, section Q7

**Query result:**

| rank_worst_first   | city      | night_orders   | store_nights   | zero_order_store_nights   | contribution_before_store   | night_store_cost   | before_store_per_order   | contribution_per_night_order   |
|:-------------------|:----------|:---------------|:---------------|:--------------------------|:----------------------------|:-------------------|:-------------------------|:-------------------------------|
| 1                  | Hyderabad | 5,061          | 224            | 0                         | 251,303.83                  | 515,200.00         | 49.65                    | -52.14                         |
| 2                  | Gurugram  | 5,239          | 224            | 0                         | 249,820.05                  | 515,200.00         | 47.68                    | -50.65                         |
| 3                  | Mumbai    | 8,973          | 224            | 0                         | 430,778.42                  | 515,200.00         | 48.01                    | -9.41                          |
| 4                  | Bengaluru | 10,070         | 224            | 0                         | 497,384.28                  | 515,200.00         | 49.39                    | -1.77                          |

**SQL (exact text executed):**

```sql
WITH night AS (
  SELECT city, COUNT(*) AS night_orders, SUM(contribution_before_store) AS contribution_before_store
  FROM clean_orders WHERE is_post_launch AND is_night GROUP BY city),
cost AS (SELECT city, COUNT(*) AS store_nights, SUM((night_orders = 0)::INT) AS zero_order_store_nights, SUM(store_night_cost) AS store_cost FROM store_nights GROUP BY city)
SELECT RANK() OVER (ORDER BY (n.contribution_before_store - c.store_cost) / NULLIF(n.night_orders, 0)) AS rank_worst_first, n.city, n.night_orders,
       c.store_nights, c.zero_order_store_nights, ROUND(n.contribution_before_store, 2) AS contribution_before_store, c.store_cost AS night_store_cost,
       ROUND(n.contribution_before_store / NULLIF(n.night_orders, 0), 2) AS before_store_per_order,
       ROUND((n.contribution_before_store - c.store_cost) / NULLIF(n.night_orders, 0), 2) AS contribution_per_night_order
FROM night n JOIN cost c USING (city) ORDER BY rank_worst_first;
```

**Qualification:** Hyderabad and Gurugram are ₹1.49 apart; the answer is the most negative value as defined.

**Validation status:** PASS: SQL = independent pandas

## Q8. What is the **night repeat rate**: of customers with at least one night order since launch, what % placed 2 or more?

**Final answer:** 85.72%

**Unit:** % of night customers

**Numerator:** 7,687 customers with 2 or more night orders

**Denominator:** 8,968 customers with at least one night order since launch

**Calculation:** Customers with at least one delivered night order since launch form the denominator; those with two or more form the numerator.

**Explanation:** All customers are not used as the denominator.

**Source table(s):** clean_orders (customer_id, is_night, is_post_launch)

**SQL reference:** Official_12_Answers.sql, section Q8

**Query result:**

| customers_with_a_night_order   | customers_with_2_or_more   | night_repeat_rate_pct   |
|:-------------------------------|:---------------------------|:------------------------|
| 8,968                          | 7,687                      | 85.72                   |

**SQL (exact text executed):**

```sql
WITH per_customer AS (SELECT customer_id, COUNT(*) AS night_orders FROM clean_orders WHERE is_post_launch AND is_night GROUP BY customer_id)
SELECT COUNT(*) AS customers_with_a_night_order, SUM((night_orders >= 2)::INT) AS customers_with_2_or_more,
       ROUND(100.0 * SUM((night_orders >= 2)::INT) / NULLIF(COUNT(*), 0), 2) AS night_repeat_rate_pct
FROM per_customer;
```

**Qualification:** Both experiment groups pooled; eight post-launch weeks only.

**Validation status:** PASS: SQL = independent pandas

## Q9. What is the **refund rate** (refunded GMV as % of GMV) for night and for day orders since launch?

**Final answer:** Night 2.719%; day 1.810%

**Unit:** % of GMV

**Numerator:** night refunded GMV ₹378,998.28; day ₹1,503,782.75

**Denominator:** night GMV ₹13,940,154.26; day GMV ₹83,063,651.18

**Calculation:** Refunded GMV / GMV since launch. Refund rows are linked to the original order, so a refund of a night order counts as night although stamped hours later.

**Explanation:** Value rate, not the share of orders refunded.

**Source table(s):** clean_orders (gmv, refund_gmv, is_night); refunds_by_order

**SQL reference:** Official_12_Answers.sql, section Q9

**Query result:**

| daypart   | gmv           | refunded_gmv   | refund_rate_pct_of_gmv   |
|:----------|:--------------|:---------------|:-------------------------|
| night     | 13,940,154.26 | 378,998.28     | 2.719                    |
| day       | 83,063,651.18 | 1,503,782.75   | 1.810                    |

**SQL (exact text executed):**

```sql
SELECT CASE WHEN is_night THEN 'night' ELSE 'day' END AS daypart, ROUND(SUM(gmv), 2) AS gmv, ROUND(SUM(refund_gmv), 2) AS refunded_gmv,
       ROUND(100.0 * SUM(refund_gmv) / NULLIF(SUM(gmv), 0), 3) AS refund_rate_pct_of_gmv
FROM clean_orders WHERE is_post_launch GROUP BY is_night ORDER BY is_night DESC;
```

**Qualification:** Refund incidence (share of orders refunded) is a different measure and is not the official one.

**Validation status:** PASS: SQL = independent pandas

## Q10. How many **duplicate order rows** did you remove?

**Final answer:** 3,579 duplicate order rows

**Unit:** rows (count)

**Numerator:** 3,579 duplicate order rows removed (3,477 delivered, 102 cancelled; 17 are copies of test orders)

**Denominator:** 330,121 raw order rows (status other than REFUNDED) holding 326,542 unique orders

**Calculation:** Duplicate key: order_id, counted on order rows only (status other than REFUNDED). One row is kept per key; when a copy is UTC-stamped the IST-native copy is kept. Copies were verified to agree on customer, store, rider, city, IST time, status, amounts, promo and test flag; no key has more than two copies and none mixes refund and order rows.

**Explanation:** Duplicate refund records are counted separately: 123 duplicate refund records removed (10,128 raw refund records, 10,005 unique). They are an additional cleaning statistic, not part of this answer. Refund rows carry their own key ('<order_id>-R'), so they never collide with an order row.

**Source table(s):** raw orders.csv (raw_orders); dedup_orders

**SQL reference:** Official_12_Answers.sql, section Q10

**Query result:**

| duplicate_order_rows_removed   | raw_order_rows   | unique_orders_kept   | of_which_delivered_rows   | of_which_cancelled_rows   |
|:-------------------------------|:-----------------|:---------------------|:--------------------------|:--------------------------|
| 3,579                          | 330,121          | 326,542              | 3,477                     | 102                       |

**SQL (exact text executed):**

```sql
-- Duplicate ORDER rows only (status other than REFUNDED), counted on the raw file by order_id. Refund records are counted separately in S3.
SELECT COUNT(*) - COUNT(DISTINCT order_id) AS duplicate_order_rows_removed,
       COUNT(*) AS raw_order_rows, COUNT(DISTINCT order_id) AS unique_orders_kept,
       SUM((status = 'DELIVERED')::INT) - COUNT(DISTINCT CASE WHEN status = 'DELIVERED' THEN order_id END) AS of_which_delivered_rows,
       SUM((status = 'CANCELLED')::INT) - COUNT(DISTINCT CASE WHEN status = 'CANCELLED' THEN order_id END) AS of_which_cancelled_rows
FROM raw_orders WHERE status <> 'REFUNDED';
```

**Qualification:** Only order rows are counted. Test-order copies are order rows and are included.

**Validation status:** PASS: SQL = independent pandas

## Q11. How many **raw rows** have timestamps stamped in UTC?

**Final answer:** 102,224 raw rows

**Unit:** rows (count)

**Numerator:** 102,224 raw rows with a UTC-stamped created_at

**Denominator:** 340,249 raw rows in orders.csv

**Calculation:** Raw rows whose created_at string ends in 'Z' (UTC marker), counted before de-duplication or filtering; the converted IST time is not used. The marker coincides with source_system = 'legacy_pos' (asserted).

**Explanation:** Includes 2,996 refund rows and 254 test rows.

**Source table(s):** raw orders.csv (created_at, source_system)

**SQL reference:** Official_12_Answers.sql, section Q11

**Query result:**

| raw_rows_with_utc_timestamps   | of_which_refund_rows   | of_which_test_rows   | rows_from_legacy_pos   | total_raw_rows   |
|:-------------------------------|:-----------------------|:---------------------|:-----------------------|:-----------------|
| 102,224                        | 2,996                  | 254                  | 102,224                | 340,249          |

**SQL (exact text executed):**

```sql
SELECT COUNT(*) AS raw_rows_with_utc_timestamps,
       SUM((status = 'REFUNDED')::INT) AS of_which_refund_rows, SUM(is_test::INT) AS of_which_test_rows,
       SUM((source_system = 'legacy_pos')::INT) AS rows_from_legacy_pos, (SELECT COUNT(*) FROM raw_orders) AS total_raw_rows
FROM raw_orders WHERE is_utc_stamped;
```

**Qualification:** Counts every raw row, including duplicates, refund rows and test orders.

**Validation status:** PASS: SQL = independent pandas

## Q12. Experiment: how many **night orders per assigned user** did the free-delivery group and the control group place since launch, and what is the % lift?

**Final answer:** Free-delivery 0.7467 vs control 0.6501 night orders per assigned user; lift +14.85%

**Unit:** night orders per assigned user; % lift

**Numerator:** free_delivery 15,754 night orders; control 13,589 night orders

**Denominator:** free_delivery 21,098 assigned users; control 20,902 assigned users (all 42,000, including users with no orders)

**Calculation:** Delivered night orders since launch per assigned user, by group; lift = (free-delivery rate / control rate - 1) x 100.

**Explanation:** Users with a night order: 4,542 vs 4,426; these are not the denominators.

**Source table(s):** experiment_assignment; clean_orders

**SQL reference:** Official_12_Answers.sql, section Q12

**Query result:**

| experiment_group   | assigned_users   | night_orders   | users_with_a_night_order   | night_orders_per_assigned_user   | lift_vs_control_pct   |
|:-------------------|:-----------------|:---------------|:---------------------------|:---------------------------------|:----------------------|
| free_delivery      | 21,098           | 15,754         | 4,542                      | 0.7467                           | 14.85                 |
| control            | 20,902           | 13,589         | 4,426                      | 0.6501                           | 0.00                  |

**SQL (exact text executed):**

```sql
WITH night_per_user AS (SELECT customer_id, COUNT(*) AS night_orders FROM clean_orders WHERE is_post_launch AND is_night GROUP BY customer_id),
per_arm AS (
  SELECT e.experiment_group, COUNT(*) AS assigned_users, COALESCE(SUM(n.night_orders), 0) AS night_orders,
         SUM((n.night_orders IS NOT NULL)::INT) AS users_with_a_night_order
  FROM experiment_assignment e LEFT JOIN night_per_user n USING (customer_id) GROUP BY e.experiment_group)
SELECT experiment_group, assigned_users, night_orders, users_with_a_night_order,
       ROUND(night_orders / NULLIF(assigned_users, 0), 4) AS night_orders_per_assigned_user,
       ROUND(100.0 * (night_orders / NULLIF(assigned_users, 0)
             / NULLIF(MAX(CASE WHEN experiment_group = 'control' THEN night_orders / NULLIF(assigned_users, 0) END) OVER (), 0) - 1), 2) AS lift_vs_control_pct
FROM per_arm ORDER BY experiment_group DESC;
```

**Qualification:** User-level randomisation; describes a fee waiver among users who all had night delivery. Statistical uncertainty is not part of the official answer.

**Validation status:** PASS: SQL = independent pandas

## Validation
The answers are produced by `build_official_answers.py` and re-verified by `Official_12_Validation.ipynb`; see `Official_12_Validation_Log.md` for assertions, reconciliations and limitations.
