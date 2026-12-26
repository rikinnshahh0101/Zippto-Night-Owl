/**
 * Official 12-Question Answer Sheet (V1.1 validated)
 * India AI Open Round 2 - Zippto Night Owl Case Competition
 * Source of truth: Official_12_Answers_a87f8868.csv & Official_12_Answers_2693c77d.md
 */

export interface OfficialAnswer {
  questionNumber: number;
  question: string;
  finalAnswer: string;
  unit: string;
  numerator: string;
  denominator: string;
  calculationMethod: string;
  sourceTable: string;
  validationStatus: string;
  details?: string;
}

export const OFFICIAL_12_ANSWERS: OfficialAnswer[] = [
  {
    questionNumber: 1,
    question: "How many delivered orders are there after cleaning (all 16 weeks)?",
    finalAnswer: "316,981 delivered orders",
    unit: "orders (count)",
    numerator: "316,981 distinct delivered, non-test order_ids",
    denominator: "not applicable (a count)",
    calculationMethod: "Distinct order_id after IST conversion and de-duplication, status DELIVERED, is_test excluded; cancelled orders and refund rows are not orders.",
    sourceTable: "clean_orders",
    validationStatus: "PASS: SQL = independent pandas",
    details: "16 weeks: 2026-08-03 to 2026-11-22. Raw orders.csv had 340,249 rows."
  },
  {
    questionNumber: 2,
    question: "What is the net GMV (GMV minus refunds) by city since launch? Rank the cities.",
    finalAnswer: "1. Bengaluru ₹32,123,771.74; 2. Mumbai ₹29,164,027.49; 3. Gurugram ₹17,017,372.66; 4. Hyderabad ₹16,815,852.52",
    unit: "INR (net GMV since launch), ranked high to low",
    numerator: "Bengaluru: GMV ₹32,768,928.70 - ₹645,156.96 refunds; Mumbai: GMV ₹29,750,190.00 - ₹586,162.51 refunds; Gurugram: GMV ₹17,351,666.92 - ₹334,294.26 refunds; Hyderabad: GMV ₹17,133,019.82 - ₹317,167.30 refunds",
    denominator: "not applicable (sums); total net GMV ₹95,121,024.41",
    calculationMethod: "Net GMV = GMV minus refunded GMV, since launch (order placed on or after 2026-09-28 00:00 IST). Each refund row is linked to original order by removing '-R' suffix.",
    sourceTable: "clean_orders (gmv, refund_gmv, city, is_post_launch), refunds_by_order",
    validationStatus: "PASS: SQL = independent pandas",
    details: "8 post-launch weeks (56 nights). Total post-launch GMV ₹97,003,805.44 minus refunds ₹1,882,781.03 = ₹95,121,024.41."
  },
  {
    questionNumber: 3,
    question: "What share of orders since launch are night orders (%)?",
    finalAnswer: "16.89%",
    unit: "% of delivered orders since launch",
    numerator: "29,343 night delivered orders",
    denominator: "173,726 delivered orders since launch (night + day)",
    calculationMethod: "Night = placed 00:00:00 to 03:59:59 IST. Share = night delivered orders / all delivered orders since launch.",
    sourceTable: "clean_orders (is_night, is_post_launch)",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Exact value: 16.8904%. Shows strong demand, but share alone does not establish incrementality."
  },
  {
    questionNumber: 4,
    question: "What is the average order value (GMV) of night orders and of day orders since launch?",
    finalAnswer: "Night ₹475.08; day ₹575.30",
    unit: "INR per delivered order (GMV)",
    numerator: "night GMV ₹13,940,154.26; day GMV ₹83,063,651.18",
    denominator: "night 29,343 orders; day 144,383 orders",
    calculationMethod: "Average GMV per delivered order since launch, separately for night and day; GMV before discounts and refunds.",
    sourceTable: "clean_orders (gmv, is_night, is_post_launch)",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Night baskets are ₹100.22 lower (-17.4%), creating lower gross margin cash per drop."
  },
  {
    questionNumber: 5,
    question: "What is the on-time % (delivered within the promised minutes) for night and for day orders since launch?",
    finalAnswer: "Night 80.31%; day 66.58%",
    unit: "% of delivered orders",
    numerator: "night 23,566 on time; day 96,136 on time",
    denominator: "night 29,343 orders (promise 15 min); day 144,383 orders (promise 10 min)",
    calculationMethod: "On time = delivered_minutes <= promised_minutes of the same order; delivered orders since launch.",
    sourceTable: "clean_orders (delivered_minutes, promised_minutes, is_night)",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Note: The promise windows differ (night 15 min vs day 10 min), so percentages are measured against different baselines."
  },
  {
    questionNumber: 6,
    question: "What is the contribution margin per order for night and for day orders since launch (net revenue after discounts, minus rider cost, packaging and night store cost, including store-nights with no orders)?",
    finalAnswer: "Night -₹21.52 per order; day ₹97.17 per order",
    unit: "INR per delivered order",
    numerator: "night: contribution before store cost ₹1,429,286.57 minus night store cost ₹2,060,800.00 = -₹631,513.43; day: contribution ₹14,030,313.76",
    denominator: "night 29,343 orders (store cost over 896 store-nights, 0 with no orders); day 144,383 orders",
    calculationMethod: "Net revenue = 22% x (GMV - discount) + delivery fee; contribution before store cost = net revenue - rider cost - INR 7 packaging. Night store cost = INR 2,300 x 16 stores x 56 nights.",
    sourceTable: "clean_orders; store_nights; cost_sheet.json; cost_rider_by_hour.csv",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Night transaction margin before store cost is +₹48.71, but allocated store cost is ₹70.23/order, driving -₹21.52 net."
  },
  {
    questionNumber: 7,
    question: "Which city has the most negative contribution margin per night order?",
    finalAnswer: "Hyderabad (-₹52.14 per night order)",
    unit: "city; INR per night order",
    numerator: "Hyderabad: ₹251,303.83 before store cost minus ₹515,200.00 store cost; Gurugram: ₹249,820.05 minus ₹515,200.00; Mumbai: ₹430,778.42 minus ₹515,200.00; Bengaluru: ₹497,384.28 minus ₹515,200.00",
    denominator: "Hyderabad: 5,061 night orders; Gurugram: 5,239; Mumbai: 8,973; Bengaluru: 10,070 (each city 224 store-nights)",
    calculationMethod: "Per city: (night contribution before store cost - city's night store cost over 224 store-nights) / city's night orders.",
    sourceTable: "clean_orders; store_nights",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Worst: Hyderabad (-₹52.14), Gurugram (-₹50.65). Mild losses: Mumbai (-₹9.41), Bengaluru (-₹1.77)."
  },
  {
    questionNumber: 8,
    question: "What is the night repeat rate: of customers with at least one night order since launch, what % placed 2 or more?",
    finalAnswer: "85.72%",
    unit: "% of night customers",
    numerator: "7,687 customers with 2 or more night orders",
    denominator: "8,968 customers with at least one night order since launch",
    calculationMethod: "Customers with at least one delivered night order since launch form denominator; those with two or more form numerator.",
    sourceTable: "clean_orders (customer_id, is_night, is_post_launch)",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Strong habituation among night trialists, but pooled across both treatment and control."
  },
  {
    questionNumber: 9,
    question: "What is the refund rate (refunded GMV as % of GMV) for night and for day orders since launch?",
    finalAnswer: "Night 2.719%; day 1.810%",
    unit: "% of GMV",
    numerator: "night refunded GMV ₹378,998.28; day ₹1,503,782.75",
    denominator: "night GMV ₹13,940,154.26; day GMV ₹83,063,651.18",
    calculationMethod: "Refunded GMV / GMV since launch. Refund rows are linked to original order.",
    sourceTable: "clean_orders (gmv, refund_gmv, is_night); refunds_by_order",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Night refund rate is 50.2% higher (+0.909 percentage points), representing operational leakage."
  },
  {
    questionNumber: 10,
    question: "How many duplicate order rows did you remove?",
    finalAnswer: "3,579 duplicate order rows",
    unit: "rows (count)",
    numerator: "3,579 duplicate order rows removed (3,477 delivered, 102 cancelled; 17 are copies of test orders)",
    denominator: "330,121 raw order rows (status other than REFUNDED) holding 326,542 unique orders",
    calculationMethod: "Duplicate key: order_id on order rows only. One row kept per key (preferring IST native).",
    sourceTable: "raw orders.csv (raw_orders); dedup_orders",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Separate cleaning stat: 123 duplicate refund records were removed separately (not order rows)."
  },
  {
    questionNumber: 11,
    question: "How many raw rows have timestamps stamped in UTC?",
    finalAnswer: "102,224 raw rows",
    unit: "rows (count)",
    numerator: "102,224 raw rows with a UTC-stamped created_at",
    denominator: "340,249 raw rows in orders.csv",
    calculationMethod: "Raw rows whose created_at ends in 'Z', counted before de-duplication or filtering. Coincides with source_system = 'legacy_pos'.",
    sourceTable: "raw orders.csv (created_at, source_system)",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Leaving these unconverted would misclassify 15,484 delivered orders between day and night and 171 across launch boundary."
  },
  {
    questionNumber: 12,
    question: "Experiment: how many night orders per assigned user did the free-delivery group and the control group place since launch, and what is the % lift?",
    finalAnswer: "Free-delivery 0.7467 vs control 0.6501 night orders per assigned user; lift +14.85%",
    unit: "night orders per assigned user; % lift",
    numerator: "free_delivery 15,754 night orders; control 13,589 night orders",
    denominator: "free_delivery 21,098 assigned users; control 20,902 assigned users (all 42,000, including users with 0 orders)",
    calculationMethod: "Delivered night orders since launch per assigned user; lift = (free_delivery rate / control rate - 1) x 100.",
    sourceTable: "experiment_assignment; clean_orders",
    validationStatus: "PASS: SQL = independent pandas",
    details: "Denominator is ALL 42,000 assigned users (ITT). Users with >=1 night order were 4,542 vs 4,426."
  }
];
