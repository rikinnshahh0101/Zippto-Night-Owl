/**
 * City-level Economics dataset (Validated V3.2.1 and Official Answer Sheet)
 * Covers 4 operating cities over the 8-week post-launch evaluation window (56 nights).
 */

export interface CityData {
  city: string;
  rankNetGmv: number;
  rankCmPerOrder: number; // 1 = worst, 4 = best
  totalPostLaunchOrders: number;
  totalGrossGmv: number;
  totalRefundGmv: number;
  totalNetGmv: number;
  nightOrders: number;
  nightOrderShare: number; // %
  nightGmvEstimated: number;
  nightContributionBeforeStore: number;
  nightStoreCost: number;
  nightContributionAfterStore: number;
  contributionBeforeStorePerOrder: number;
  contributionAfterStorePerOrder: number;
  nightStores: number;
  dayStores: number;
  storeNights: number;
  avgNightOrdersPerStoreNight: number;
  statusText: string;
  densityStatus: 'Critical Deficit' | 'Near Break-Even';
}

export const CITIES_DATA: CityData[] = [
  {
    city: "Hyderabad",
    rankNetGmv: 4,
    rankCmPerOrder: 1, // Worst
    totalPostLaunchOrders: 30642,
    totalGrossGmv: 17133019.82,
    totalRefundGmv: 317167.30,
    totalNetGmv: 16815852.52,
    nightOrders: 5061,
    nightOrderShare: 16.52,
    nightGmvEstimated: 2404379.88,
    nightContributionBeforeStore: 251303.83,
    nightStoreCost: 515200.00,
    nightContributionAfterStore: -263896.17,
    contributionBeforeStorePerOrder: 49.65,
    contributionAfterStorePerOrder: -52.14,
    nightStores: 4,
    dayStores: 7,
    storeNights: 224,
    avgNightOrdersPerStoreNight: 22.59,
    statusText: "Severe order-density deficit. Fixed store cost of ₹101.80/order overwhelms ₹49.65 unit contribution.",
    densityStatus: "Critical Deficit"
  },
  {
    city: "Gurugram",
    rankNetGmv: 3,
    rankCmPerOrder: 2, // 2nd worst
    totalPostLaunchOrders: 31009,
    totalGrossGmv: 17351666.92,
    totalRefundGmv: 334294.26,
    totalNetGmv: 17017372.66,
    nightOrders: 5239,
    nightOrderShare: 16.90,
    nightGmvEstimated: 2488944.12,
    nightContributionBeforeStore: 249820.05,
    nightStoreCost: 515200.00,
    nightContributionAfterStore: -265379.95,
    contributionBeforeStorePerOrder: 47.68,
    contributionAfterStorePerOrder: -50.65,
    nightStores: 4,
    dayStores: 7,
    storeNights: 224,
    avgNightOrdersPerStoreNight: 23.39,
    statusText: "Severe density deficit. Fixed store cost of ₹98.34/order results in -₹50.65 margin per drop.",
    densityStatus: "Critical Deficit"
  },
  {
    city: "Mumbai",
    rankNetGmv: 2,
    rankCmPerOrder: 3,
    totalPostLaunchOrders: 53326,
    totalGrossGmv: 29750190.00,
    totalRefundGmv: 586162.51,
    totalNetGmv: 29164027.49,
    nightRorders: 8973,
    nightRorderShare: 16.83,
    nightGmvEstimated: 4262892.84,
    nightContributionBeforeStore: 430778.42,
    nightStoreCost: 515200.00,
    nightContributionAfterStore: -84421.58,
    contributionBeforeStorePerOrder: 48.01,
    contributionAfterStorePerOrder: -9.41,
    nightStores: 4,
    dayStores: 7,
    storeNights: 224,
    avgNightOrdersPerStoreNight: 40.06,
    statusText: "Approaching break-even. Density of 40 orders/store-night cuts fixed cost drag to ₹57.42/order.",
    densityStatus: "Near Break-Even"
  },
  {
    city: "Bengaluru",
    rankNetGmv: 1,
    rankCmPerOrder: 4, // Best
    totalPostLaunchOrders: 58749,
    totalGrossGmv: 32768928.70,
    totalRefundGmv: 645156.96,
    totalNetGmv: 32123771.74,
    nightOrders: 10070,
    nightOrderShare: 17.14,
    nightGmvEstimated: 4784055.20,
    nightContributionBeforeStore: 497384.28,
    nightStoreCost: 515200.00,
    nightContributionAfterStore: -17815.72,
    contributionBeforeStorePerOrder: 49.39,
    contributionAfterStorePerOrder: -1.77,
    nightStores: 4,
    dayStores: 7,
    storeNights: 224,
    avgNightOrdersPerStoreNight: 44.96,
    statusText: "Closest to viability at -₹1.77/order. 45 orders/store-night almost fully covers the ₹2,300 night store overhead.",
    densityStatus: "Near Break-Even"
  }
];

export const STORE_DEMAND_DISTRIBUTION_FINDINGS = {
  nightStoresPerCity: 4,
  dayStoresPerCity: 7,
  ratioLargestToSmallestStore: "1.047 to 1.065",
  relativeDispersionCV: "1.6% to 2.2% (chance alone: 1.7% to 2.4%)",
  chiSquarePValueAgainstEqualSplit: "0.21 to 0.71",
  smallestSingleStoreExcessDetectableAt80Power: "6% to 8%",
  observedStoreNightRange: "10 to 66 orders (median 31)",
  consecutiveOrdersSameStoreShare: "14.8% (vs 14.3% expected under uniform choice)",
  mandatoryCaveat: "Failure to detect a statistically significant departure from equal demand does not prove that stores have equal demand or that remaining stores can absorb displaced orders.",
  catchmentNote: "City-level customer-per-store figures are proxies, not verified store catchment measures."
};

export const BREAK_EVEN_RECONCILIATION = {
  networkPooledBreakEvenVolume: 47.22,
  networkPooledFormula: "₹2,300 fixed store-night cost / ₹48.71 pooled pre-store CM per order = 47.22 orders/store-night",
  bengaluruBreakEvenVolume: 46.57,
  bengaluruFormula: "₹2,300 fixed store-night cost / ₹49.39 Bengaluru pre-store CM per order = 46.57 (approx. 46.5) orders/store-night",
  mumbaiBreakEvenVolume: 47.91,
  mumbaiFormula: "₹2,300 fixed store-night cost / ₹48.01 Mumbai pre-store CM per order = 47.91 orders/store-night",
  gurugramBreakEvenVolume: 48.24,
  gurugramFormula: "₹2,300 fixed store-night cost / ₹47.68 Gurugram pre-store CM per order = 48.24 orders/store-night",
  hyderabadBreakEvenVolume: 46.32,
  hyderabadFormula: "₹2,300 fixed store-night cost / ₹49.65 Hyderabad pre-store CM per order = 46.32 orders/store-night",
  reconciliationSummary: "46.5 orders/store-night represents the Bengaluru-specific break-even threshold (where pre-store margin is ₹49.39). 47.22 orders/store-night represents the overall network pooled break-even threshold (where average pre-store margin is ₹48.71)."
};
