/**
 * Customer Insights Dataset (V3.2.1 validated)
 * Covers repeat rates, frequency distributions, cross-time behavior,
 * and the late-evening pre-launch customer segment.
 */

export interface FrequencyBucket {
  ordersPlaced: string;
  customers: number;
  sharePct: number;
  cumulativePct: number;
}

export const NIGHT_FREQUENCY_DISTRIBUTION: FrequencyBucket[] = [
  { ordersPlaced: "1 order (single trial)", customers: 1281, sharePct: 14.28, cumulativePct: 14.28 },
  { ordersPlaced: "2 orders", customers: 2145, sharePct: 23.92, cumulativePct: 38.20 },
  { ordersPlaced: "3–4 orders", customers: 2890, sharePct: 32.23, cumulativePct: 70.43 },
  { ordersPlaced: "5+ orders (heavy night user)", customers: 2652, sharePct: 29.57, cumulativePct: 100.00 }
];

export const CUSTOMER_BEHAVIOR_METRICS = {
  totalAssignedPool: 42000,
  customersWithNightOrder: 8968,
  customersWith2PlusNightOrders: 7687,
  nightRepeatRatePct: 85.72,
  repeatRateFormula: "(7,687 / 8,968) * 100",
  daytimeOrderIntensityNightUsers: "4.28 day orders/customer over 8 weeks",
  daytimeOrderIntensityDayOnlyUsers: "3.21 day orders/customer over 8 weeks",
  observationalWarning: "Observational evidence, not causal. Night users are naturally higher-intensity grocery buyers. Do not infer that night delivery caused daytime habit formation."
};

export const LATE_EVENING_SEGMENT = {
  segmentName: "Pre-Launch Late-Evening Shoppers",
  definition: "Customers with at least 2 delivered orders from 21:00 (9 PM) onwards in the 8 pre-launch weeks",
  eligibleUsers: 5978,
  eligibleUserSharePct: 14.23,
  observedTotalContributionLiftPerUser: 24.60,
  hypothetical8WeekGainIfReal: 147058.80, // 5,978 * 24.60
  nightContributionEffect: -9.80, // Still negative!
  daytimeContributionEffect: 34.40, // Drives apparent total lift in observational data
  pValues: {
    unadjusted: 0.014,
    familywiseMultiplicityAdjustedAcross9Definitions: 0.106
  },
  status: "Exploratory / Unconfirmed",
  caveats: [
    "Promising exploratory evidence, but failed familywise significance (p = 0.106) across 9 post-hoc definitions.",
    "The apparent total contribution lift is driven entirely by daytime orders (+₹34.40); night-only contribution remains negative (-₹9.80).",
    "Requires prospective confirmatory randomized testing (12–16 weeks) before any budget allocation.",
    "Do NOT treat this segment as a proven profitable marketing strategy."
  ],
  powerBeyond8Weeks: {
    detectableEffect8Weeks: 24.70,
    detectableEffect12Weeks: 31.80,
    detectableEffect16Weeks: 38.00,
    varianceGrowthExponent: 0.63
  }
};
