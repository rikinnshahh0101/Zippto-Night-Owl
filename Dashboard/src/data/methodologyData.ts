/**
 * Methodology and Data Dictionary
 * Source: Official_12_Validation_Log_94924d08.md, Official_12_Answers_2693c77d.md,
 * and V3.2.1 Final Reporting Audit.
 */

export interface CleaningStep {
  step: string;
  rows: number;
  explanation: string;
}

export const CLEANING_FUNNEL: CleaningStep[] = [
  {
    step: "Raw rows in orders.csv",
    rows: 340249,
    explanation: "Initial row count extracted from raw orders.csv file including orders, refunds, and tests."
  },
  {
    step: "Duplicate order rows removed (Q10)",
    rows: 3579,
    explanation: "Duplicate order_id instances on status <> 'REFUNDED'. 3,477 delivered copies, 102 cancelled copies, 17 test order copies. Preferring IST-native row when paired with UTC copy."
  },
  {
    step: "Duplicate refund records removed (separate)",
    rows: 123,
    explanation: "Separate duplicate refund rows. Counted independently from duplicate order rows (never blended in Q10)."
  },
  {
    step: "Refund records kept and linked to orders",
    rows: 10005,
    explanation: "Valid refund rows (linked to original delivered order by removing '-R' suffix; net refunds ₹3,374,553.45 across all 16 weeks)."
  },
  {
    step: "Test orders excluded",
    rows: 900,
    explanation: "Flagged with is_test = true (coinciding with customer ID 'C_TEST_QA')."
  },
  {
    step: "Cancelled orders excluded",
    rows: 8661,
    explanation: "Orders with status = 'CANCELLED' (non-test, de-duplicated)."
  },
  {
    step: "Cleaned delivered orders kept (Q1)",
    rows: 316981,
    explanation: "Valid non-test delivered orders across all 16 weeks (2026-08-03 to 2026-11-22 IST)."
  }
];

export interface DataDictionaryEntry {
  metric: string;
  sourceFile: string;
  sourceColumns: string;
  formula: string;
  denominator: string;
  nature: 'Observed' | 'Derived' | 'Scenario Modelled';
  officialQuestionRef?: string;
  notes: string;
}

export const DATA_DICTIONARY: DataDictionaryEntry[] = [
  {
    metric: "Delivered Orders (All 16 Weeks)",
    sourceFile: "orders.csv",
    sourceColumns: "order_id, status, is_test",
    formula: "COUNT(DISTINCT order_id) WHERE status = 'DELIVERED' AND NOT is_test",
    denominator: "N/A (Count)",
    nature: "Observed",
    officialQuestionRef: "Q1",
    notes: "316,981 clean delivered orders."
  },
  {
    metric: "Net GMV by City (Since Launch)",
    sourceFile: "orders.csv, refunds_by_order",
    sourceColumns: "gmv, refund_gmv, city, is_post_launch",
    formula: "SUM(gmv - refund_gmv) WHERE is_post_launch GROUP BY city",
    denominator: "N/A (Sum)",
    nature: "Derived",
    officialQuestionRef: "Q2",
    notes: "Bengaluru ₹32.12M, Mumbai ₹29.16M, Gurugram ₹17.02M, Hyderabad ₹16.82M."
  },
  {
    metric: "Night Order Share (%)",
    sourceFile: "clean_orders",
    sourceColumns: "is_night, is_post_launch",
    formula: "SUM(is_night) / COUNT(*)",
    denominator: "All 173,726 delivered orders since launch (night + day)",
    nature: "Derived",
    officialQuestionRef: "Q3",
    notes: "16.8904% (29,343 / 173,726)."
  },
  {
    metric: "Average Order Value (AOV)",
    sourceFile: "clean_orders",
    sourceColumns: "gmv, is_night, is_post_launch",
    formula: "SUM(gmv) / COUNT(*)",
    denominator: "Night delivered orders (29,343) vs Day delivered orders (144,383)",
    nature: "Derived",
    officialQuestionRef: "Q4",
    notes: "Night ₹475.08 vs Day ₹575.30."
  },
  {
    metric: "On-Time Delivery %",
    sourceFile: "clean_orders",
    sourceColumns: "delivered_minutes, promised_minutes, is_night",
    formula: "SUM(delivered_minutes <= promised_minutes) / COUNT(*)",
    denominator: "Night orders (promise 15 min) vs Day orders (promise 10 min)",
    nature: "Derived",
    officialQuestionRef: "Q5",
    notes: "Night 80.31% vs Day 66.58%. Measured against different promise windows."
  },
  {
    metric: "Contribution Margin Per Order",
    sourceFile: "clean_orders, store_nights, cost_sheet.json, cost_rider_by_hour.csv",
    sourceColumns: "gmv, discount, delivery_fee, rider_cost, packaging_cost, store_night_cost",
    formula: "[Net Revenue (22%*(GMV-discount) + fee) - Rider Cost - Packaging (₹7) - Night Store Cost] / Orders",
    denominator: "Delivered orders (Night: 29,343; Day: 144,383)",
    nature: "Derived",
    officialQuestionRef: "Q6",
    notes: "Night -₹21.52/order (+₹48.71 before store cost - ₹70.23 store cost); Day ₹97.17/order."
  },
  {
    metric: "City Contribution Per Night Order",
    sourceFile: "clean_orders, store_nights",
    sourceColumns: "city, contribution_before_store, store_night_cost",
    formula: "(City Night CM Before Store - City Store Cost [₹515,200]) / City Night Orders",
    denominator: "City night delivered orders",
    nature: "Derived",
    officialQuestionRef: "Q7",
    notes: "Worst: Hyderabad -₹52.14, Gurugram -₹50.65, Mumbai -₹9.41, Bengaluru -₹1.77."
  },
  {
    metric: "Night Repeat Rate (%)",
    sourceFile: "clean_orders",
    sourceColumns: "customer_id, is_night, is_post_launch",
    formula: "COUNT(customers with >= 2 night orders) / COUNT(customers with >= 1 night order)",
    denominator: "8,968 customers who placed at least one night order since launch",
    nature: "Derived",
    officialQuestionRef: "Q8",
    notes: "85.72% (7,687 / 8,968)."
  },
  {
    metric: "Refund Rate (% of GMV)",
    sourceFile: "clean_orders, refunds_by_order",
    sourceColumns: "gmv, refund_gmv, is_night",
    formula: "SUM(refund_gmv) / SUM(gmv)",
    denominator: "Total GMV in period (Night: ₹13.94M; Day: ₹83.06M)",
    nature: "Derived",
    officialQuestionRef: "Q9",
    notes: "Night 2.719% vs Day 1.810%."
  },
  {
    metric: "Duplicate Order Rows Removed",
    sourceFile: "raw orders.csv",
    sourceColumns: "order_id, status",
    formula: "COUNT(*) - COUNT(DISTINCT order_id) WHERE status <> 'REFUNDED'",
    denominator: "330,121 raw order rows",
    nature: "Observed",
    officialQuestionRef: "Q10",
    notes: "3,579 rows. 123 duplicate refund records removed separately."
  },
  {
    metric: "UTC Timestamped Raw Rows",
    sourceFile: "raw orders.csv",
    sourceColumns: "created_at, source_system",
    formula: "COUNT(*) WHERE created_at LIKE '%Z'",
    denominator: "340,249 raw rows",
    nature: "Observed",
    officialQuestionRef: "Q11",
    notes: "102,224 rows (all from legacy_pos). Converted +05:30 to IST."
  },
  {
    metric: "Experiment Night Orders Per Assigned User & Lift",
    sourceFile: "experiment_assignment.csv, clean_orders",
    sourceColumns: "experiment_group, customer_id, night_orders",
    formula: "Orders / Assigned Users; Lift = (Rate_treatment / Rate_control - 1) * 100",
    denominator: "All 42,000 assigned users (Free Delivery: 21,098; Control: 20,902)",
    nature: "Derived",
    officialQuestionRef: "Q12",
    notes: "Free Delivery: 0.7467 vs Control: 0.6501 (+14.85% lift)."
  }
];

export const METHODOLOGICAL_LIMITATIONS = [
  {
    title: "1. Fee Waiver Test vs. Causal Service Launch",
    description: "The experiment tests waiving a delivery fee among users who ALREADY had midnight-to-4 AM service enabled. It does NOT establish the causal effect of launching or terminating night service across the entire population."
  },
  {
    title: "2. Observational Daytime Overlap",
    description: "Night customers place more daytime orders, but this is an observational correlation among high-frequency shoppers. It does not establish that night delivery caused daytime habit formation or retention."
  },
  {
    title: "3. Store Consolidation Lacks Catchment Proof",
    description: "Consecutive orders from the same customer choose the same store only 14.8% of the time (vs 14.3% under uniform random choice). Customer and store GPS coordinates are absent, so geographic catchment density and demand migration cannot be verified from the data."
  },
  {
    title: "4. Rider Cost Differences are Contractual, Not Guaranteed Savings",
    description: "Night rider cost of ₹58.00 vs day rider cost of ₹34.81 is an observed accounting cost. Rates cannot be arbitrarily lowered without auditing rider supply, night surge incentives, and contract terms."
  },
  {
    title: "5. Hourly Store Costs are Allocated, Not Avoidable",
    description: "Hourly fixed store costs (₹515,200/hr) are mathematical allocations of the ₹2,300 store-night fee. Closing an hour (like 03:00) does not save this cost unless store lease and staffing contracts explicitly permit hour-by-hour reduction."
  },
  {
    title: "6. Refund Reasons are Unavailable",
    description: "Night refund rate is 50% higher (2.719% vs 1.810%), but refund reason codes (e.g. late delivery, damaged item, stockout, wrong item) are not in the dataset to prove root cause."
  },
  {
    title: "7. Promotion Total Contribution is Fragile Under Multiplicity Correction",
    description: "While the unadjusted p-value for total contribution difference (-₹7.47) is p = 0.020, Holm multiplicity adjustment across endpoints yields p = 0.102 (not significant at alpha = 0.05). In contrast, the night-only loss (-₹12.48) is robustly significant (p < 0.001)."
  }
];
