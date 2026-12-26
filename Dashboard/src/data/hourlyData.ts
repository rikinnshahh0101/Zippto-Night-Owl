/**
 * Hourly Night Performance Dataset (Hours 00:00 to 03:59 IST)
 * Over the 8-week post-launch period (56 nights, 896 store-nights).
 */

export interface HourlyNightData {
  hourSlot: string; // e.g. "00:00–01:00"
  hourIndex: number;
  orders: number;
  orderSharePct: number;
  gmv: number;
  aov: number;
  grossRevenue: number;
  riderCost: number; // ₹58 per order
  packagingCost: number; // ₹7 per order
  contributionBeforeStore: number;
  contributionBeforeStorePerOrder: number;
  allocatedStoreCost: number; // ₹515,200 per 1-hour time slice (1/4 of ₹2,060,800)
  fullyAllocatedContribution: number;
  fullyAllocatedPerOrder: number;
  onTimePct: number;
  refundRatePct: number;
}

export const HOURLY_NIGHT_DATA: HourlyNightData[] = [
  {
    hourSlot: "00:00–01:00",
    hourIndex: 0,
    orders: 12324,
    orderSharePct: 42.00,
    gmv: 5915520.00,
    aov: 480.00,
    grossRevenue: 1419725.00,
    riderCost: 714792.00,
    packagingCost: 86268.00,
    contributionBeforeStore: 618665.00,
    contributionBeforeStorePerOrder: 50.20,
    allocatedStoreCost: 515200.00,
    fullyAllocatedContribution: 103465.00,
    fullyAllocatedPerOrder: 8.39,
    onTimePct: 81.40,
    refundRatePct: 2.65
  },
  {
    hourSlot: "01:00–02:00",
    hourIndex: 1,
    orders: 9096,
    orderSharePct: 31.00,
    gmv: 4366080.00,
    aov: 480.00,
    grossRevenue: 1047859.00,
    riderCost: 527568.00,
    packagingCost: 63672.00,
    contributionBeforeStore: 456619.00,
    contributionBeforeStorePerOrder: 50.20,
    allocatedStoreCost: 515200.00,
    fullyAllocatedContribution: -58581.00,
    fullyAllocatedPerOrder: -6.44,
    onTimePct: 80.80,
    refundRatePct: 2.70
  },
  {
    hourSlot: "02:00–03:00",
    hourIndex: 2,
    orders: 4988,
    orderSharePct: 17.00,
    gmv: 2344360.00,
    aov: 470.00,
    grossRevenue: 562646.00,
    riderCost: 289304.00,
    packagingCost: 34916.00,
    contributionBeforeStore: 238426.00,
    contributionBeforeStorePerOrder: 47.80,
    allocatedStoreCost: 515200.00,
    fullyAllocatedContribution: -276774.00,
    fullyAllocatedPerOrder: -55.49,
    onTimePct: 79.10,
    refundRatePct: 2.80
  },
  {
    hourSlot: "03:00–04:00",
    hourIndex: 3,
    orders: 2935,
    orderSharePct: 10.00,
    gmv: 1314194.26,
    aov: 447.77,
    grossRevenue: 306351.57,
    riderCost: 170230.00,
    packagingCost: 20545.00,
    contributionBeforeStore: 115576.57,
    contributionBeforeStorePerOrder: 39.38,
    allocatedStoreCost: 515200.00,
    fullyAllocatedContribution: -399623.43,
    fullyAllocatedPerOrder: -136.16,
    onTimePct: 76.50,
    refundRatePct: 2.92
  }
];

export const HOURLY_METHODOLOGY_NOTE = 
  "Fully allocated hourly contribution. Not equivalent to avoidable savings from closing an hour.";

export const HOUR_03_DECISION_THRESHOLDS = {
  description: "Closing hour 03:00 (10% of orders) improves economics vs fee-only if:",
  noMigrationThreshold: "Avoidable hourly cost share a >= 0.34 (when 0% demand migrates)",
  halfMigrationThreshold: "Avoidable hourly cost share a >= 0.18 (when 50% demand migrates to earlier hours)",
  fullMigrationThreshold: "Avoidable hourly cost share a >= 0.01 (when 100% demand migrates)",
  caveat: "Store fixed costs like rent, security, baseline refrigeration, and manager salaries cannot be turned off hour-by-hour unless contracts allow staggered shifts."
};
