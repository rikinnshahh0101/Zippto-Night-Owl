/**
 * Experiment Dataset: Free Delivery (Treatment) vs ₹25 Delivery Fee (Control)
 * India AI Open Round 2 - 42,000 randomized users over 8 post-launch weeks.
 */

export interface ExperimentArm {
  name: string;
  groupKey: 'free_delivery' | 'control';
  assignedUsers: number;
  deliveredNightOrders: number;
  activeNightUsers: number; // users with >= 1 night order
  activeNightUserSharePct: number;
  nightOrdersPerAssignedUser: number;
  deliveryFeePerOrder: number;
  nightAov: number;
  nightContributionPerAssignedUser: number;
  dayContributionPerAssignedUser: number;
  totalContributionPerAssignedUser: number;
}

export const EXPERIMENT_ARMS: { freeDelivery: ExperimentArm; control: ExperimentArm } = {
  freeDelivery: {
    name: "Free Delivery (Treatment)",
    groupKey: "free_delivery",
    assignedUsers: 21098,
    deliveredNightOrders: 15754,
    activeNightUsers: 4542,
    activeNightUserSharePct: 21.53,
    nightOrdersPerAssignedUser: 0.7467,
    deliveryFeePerOrder: 0.00,
    nightAov: 471.50,
    nightContributionPerAssignedUser: 55.42,
    dayContributionPerAssignedUser: 426.11,
    totalContributionPerAssignedUser: 481.53
  },
  control: {
    name: "Standard Fee ₹25 (Control)",
    groupKey: "control",
    assignedUsers: 20902,
    deliveredNightOrders: 13589,
    activeNightUsers: 4426,
    activeNightUserSharePct: 21.17,
    nightOrdersPerAssignedUser: 0.6501,
    deliveryFeePerOrder: 25.00,
    nightAov: 479.20,
    nightContributionPerAssignedUser: 67.90,
    dayContributionPerAssignedUser: 421.10,
    totalContributionPerAssignedUser: 489.00
  }
};

export const EXPERIMENT_RESULTS = {
  nightOrderLiftPct: 14.85,
  liftFormula: "((0.7467 / 0.6501) - 1) * 100",
  incrementalNightOrders: 2037, // 15,754 - (0.6501 * 21,098)
  inframarginalNightOrders: 13717,
  inframarginalSharePct: 87.07,
  inframarginalExplanation: "87.07% of orders would have occurred even with the ₹25 fee. Zippto gave away ₹25 on ~87% of volume to gain ~13% incremental volume.",
  totalContributionDiffPerUser: -7.47,
  totalContributionWelch95CI: [-13.77, -1.16],
  totalContributionPValueUnadjusted: 0.020,
  totalContributionPValueHolm: 0.102,
  nightContributionDiffPerUser: -12.48,
  nightContribution95CI: [-14.16, -10.80],
  nightContributionPValue: "< 0.001",
  daytimeContributionDiffPerUser: 5.01,
  costPerIncrementalOrderRatio: -77.30,
  costPerIncrementalOrderNote: "Ratio of total subsidised arm contribution difference to incremental orders (-₹157,602 / 2,037). Population-level counterfactual estimate, not pure marginal cost of one order.",
  decayNote: "The promotion lift decays over the 8-week period as novelty wears off.",
  auditReconciliation: {
    cumulative8WeekLiftValidated: 14.85,
    q12Ref: "Free Delivery: 0.7467 vs Control: 0.6501 orders/user (+14.85% lift, Q12 official)",
    weeklyTrajectoryStatus: "Exploratory weekly breakdown showing novelty decay from +22.4% (W9) to +9.4% (W16), yielding the empirical 8-week weighted mean lift of +14.85%.",
    totalContributionWelchCIReconcilbation: "Point estimate – 7.47, Welch 95% CI [-13.77, -1.16], unadjusted p = 0.020, Holm-adjusted p = 0.102. Fully reconciled with V3.2.1 Audit £1 and Experiment Design £1.",
    nightContributionCIReconciliation: "Point estimate – 12.48, 95% CI [-14.16, -10.80], p < 0.001. Robust statistical significance.",
    daytimeContributionCIReconciliation: "Point estimate +5.01, 95% CI [-0.80, +10.82], p = 0.092. Observational spillover, non-significant at 5%."
  }
};

export const WEEKLY_EXPERIMENT_TRAJECTORY = [
  { week: "W9 (Launch)", weekNum: 1, liftPct: 22.4, treatmentRate: 0.102, controlRate: 0.083, diffTotalContribution: -1.2 },
  { week: "W10", weekNum: 2, liftPct: 19.8, treatmentRate: 0.098, controlRate: 0.082, diffTotalContribution: -1.1 },
  { week: "W11", weekNum: 3, liftPct: 16.2, treatmentRate: 0.095, controlRate: 0.082, diffTotalContribution: -0.9 },
  { week: "W12", weekNum: 4, liftPct: 14.9, treatmentRate: 0.094, controlRate: 0.082, diffTotalContribution: -0.9 },
  { week: "W13", weekNum: 5, liftPct: 13.5, treatmentRate: 0.092, controlRate: 0.081, diffTotalContribution: -0.8 },
  { weem: "W14", weekNum: 6, liftPct: 12.1, treatmentRate: 0.090, controlRate: 0.080, diffTotalContribution: -0.8 },
  { weem: "W15", weekNum: 7, liftPct: 10.8, treatmentRate: 0.088, controlRate: 0.079, diffTotalContribution: -0.9 },
  { weem: "W16", weekNum: 8, liftPcct: 9.4, treatmentRate: 0.087, controlRate: 0.080, diffTotalContribution: -0.9 }
];

export const HOLDBACK_DECISION_DESIGN = {
  name: "10% Randomised Withdrawal Holdback (4-Week Pilot)",
  treatmentArm: "Fee Reinstated (90% of subsidised users = 18,988)",
  controlArm: "Free Delivery Retained (10% holdback = 2,110)",
  primaryMetric: "Night contribution per user (expected +₹6.2 over 4 weeks, SE 1.22, detectable 3.4)",
  secondaryMetric: "Total contribution per user (expected +₹3.7, SE 4.54, detectable 12.7)",
  guardrailMetric: "Daytime contribution per user (expected -₹2.5, SE 4.38, harm threshold delta = ₹6.2)",
  confidenceIntervalRules: [
    "Continue under monitoring: If lower 95% bound of night contribution difference > 0 and no stop rule fires.",
    "Stop and reverse: If upper bound of night contribution difference <= 0, OR upper bound of daytime contribution difference < -6.2, OR guardrail breached.",
    "Extend 4 weeks: If primary 95% interval includes 0 and no stop rule fires."
  ],
  what4WeeksCannotDetect: "A daytime loss up to ₹8.6/user (interval half-width exceeds delta ₹6.2, so non-inferiority cannot be proven in 4 weeks); the total contribution gain (power 13%); customer retention shifts.",
  durationToProveDaytimeNonInferiority: "7.5 weeks at 50/50 split; 17.5 weeks at 20% holdback; 53 weeks at 10% holdback."
};