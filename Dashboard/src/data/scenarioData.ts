/**
 * Strategic Scenarios Dataset and Calculator
 * Source: Final_Strategic_Decision_Matrix_eb9aa598.csv & V3.2.1 Final Reporting Audit
 */

export interface ScenarioMatrixItem {
  id: string;
  recommendation: string;
  timing: string;
  evidenceStrength: string;
  estimatedImpact8wkInr: string;
  keyAssumptions: string;
  reversibility: string;
  customerRisk: string;
  evidenceRequiredOrUncertainty: string;
  decisionRule: string;
  status: 'Recommended' | 'Pilot Confirmatory' | 'Data Gathering First' | 'Not Recommended';
}

export const STRATEGIC_DECISION_MATRIX: ScenarioMatrixItem[] = [
  {
    id: "REC-1",
    recommendation: "1. End blanket free delivery (staged, with 10% holdback)",
    timing: "Immediate",
    evidenceStrength: "Stronger for night-only contribution (randomised, p<0.001); weaker for total contribution (p=0.020, Holm 0.102)",
    estimatedImpact8wkInr: "+263k night-only (228k to 299k); +157k total (24k to 291k) per 8 weeks if half of users are subsidised",
    keyAssumptions: "Withdrawal response resembles paying arm; customer backlash remains unmeasured; daytime effect assumed small",
    reversibility: "High: fee can be reinstated anytime in app settings",
    customerRisk: "Medium: some free-arm users lose a perceived perk",
    evidenceRequiredOrUncertainty: "Daytime non-inferiority needs ~7.5 wks at 50/50 or 17.5 wks at 20% holdback; total benefit cannot realistically be confirmed by short holdout",
    decisionRule: "Continue if lower 95% bound of night contribution difference > 0 and no stop rule fires; stop if upper bound <= 0 or daytime upper bound < -₹6.2/user.",
    status: "Recommended"
  },
  {
    id: "REC-2",
    recommendation: "2. Test targeted late-evening promotion",
    timing: "Pilot (confirmatory)",
    evidenceStrength: "Exploratory; requires confirmation (familywise p = 0.106 across nine definitions)",
    estimatedImpact8wkInr: "Up to +147k per 8 weeks across 5,978 users if the observed effect were real; likely smaller",
    keyAssumptions: "Effect persists in new prospective cohort; eligibility computable from history; daytime gain is truly caused by offer",
    reversibility: "High",
    customerRisk: "Low-Medium",
    evidenceRequiredOrUncertainty: "Why night fee waiver would stimulate daytime grocery buying; whether effect survives fresh prospective sample",
    decisionRule: "Adopt only if total contribution per eligible user is positive with 95% CI above zero over 12–16 weeks.",
    status: "Pilot Confirmatory"
  },
  {
    id: "REC-3",
    recommendation: "3. Obtain store-level cost and location data",
    timing: "Data first",
    evidenceStrength: "Prerequisite information gathering; no cost",
    estimatedImpact8wkInr: "Unlocks store & hour scenarios, whose total night contribution ranges from -1.06M to +0.72M across parameter grid",
    keyAssumptions: "Accounting records can isolate avoidable vs fixed store lease commitments",
    reversibility: "Fully reversible",
    customerRisk: "None",
    evidenceRequiredOrUncertainty: "Avoidable share of store night cost (a); hourly roster contracts; store & customer GPS coordinates; capacity limits",
    decisionRule: "Decides every store/hour action: no store closures or schedule cuts until avoidable share a is verified.",
    status: "Data Gathering First"
  },
  {
    id: "REC-4",
    recommendation: "4. Pilot store consolidation (Gurugram & Hyderabad first)",
    timing: "Pilot after data",
    evidenceStrength: "Scenario-dependent; conditional on verified avoidable costs; store IDs carry no catchment and equal volumes not shown",
    estimatedImpact8wkInr: "Gurugram + Hyderabad to 2 stores each vs fee-only: -297k to +515k. Beats fee-only if a >= 0.58 (0% retained), 0.29 (50% retained), 0.00 (100% retained)",
    keyAssumptions: "Displaced demand migrates to remaining stores at average margin with no capacity or distance penalty",
    reversibility: "Partly reversible (contracts / staffing)",
    customerRisk: "Medium-High: slower delivery or lost coverage radius",
    evidenceRequiredOrUncertainty: "Store coordinates, delivery radii, dark store capacity, customer migration behavior",
    decisionRule: "Proceed only if verified a >= 0.5 and pilot empirically measures demand retention.",
    status: "Pilot Confirmatory"
  },
  {
    id: "REC-5",
    recommendation: "5. Pilot shorter hours (close 03:00–04:00)",
    timing: "Pilot after data",
    evidenceStrength: "Scenario-dependent; conditional on verified avoidable hourly costs",
    estimatedImpact8wkInr: "-176k to +510k vs fee-only; beats fee-only if a >= 0.34 (no migration), 0.18 (half migrate), 0.01 (all migrate)",
    keyAssumptions: "Hourly fixed cost partly avoidable; displaced 03:00 shoppers shift orders to earlier hours",
    reversibility: "Partly reversible",
    customerRisk: "Medium: loss of service for ~10% of night shoppers",
    evidenceRequiredOrUncertainty: "Shift rosters, dark store security contract terms, order timestamp migration",
    decisionRule: "Proceed only if verified hourly avoidable share >= 0.34 (no migration) or >= 0.18 (half migrate).",
    status: "Pilot Confirmatory"
  },
  {
    id: "REC-6",
    recommendation: "6. Review rider contracts and utilisation",
    timing: "Data first",
    evidenceStrength: "Observed cost difference only (₹58.00 night vs ₹34.81 day)",
    estimatedImpact8wkInr: "+85k per 5% cut of night rider cost (break-even cut is 37%)",
    keyAssumptions: "Rate can fall without rider attrition or delivery speed deterioration",
    reversibility: "Depends on rider labor market & supply contracts",
    customerRisk: "Medium: rider shortages at 2 AM could blow out delivery times",
    evidenceRequiredOrUncertainty: "Shift lengths, night surge guarantees, idle time, incentive structures",
    decisionRule: "Do not count as savings until contract audit confirms what is renegotiable without supply failure.",
    status: "Data Gathering First"
  },
  {
    id: "REC-7",
    recommendation: "7. Run randomised availability holdout",
    timing: "Pilot after cost data",
    evidenceStrength: "Addresses causal effect of night service availability (currently unestablished by fee waiver test)",
    estimatedImpact8wkInr: "Decisive only if avoidable store cost share a > 0.69; below that, night stays on contribution grounds",
    keyAssumptions: "App can selectively hide midnight delivery for a holdout user cohort",
    reversibility: "High",
    customerRisk: "Medium for holdout users who lose access",
    evidenceRequiredOrUncertainty: "Daytime spillover per user vs threshold table",
    decisionRule: "Closes night service only if daytime spillover is below threshold for verified a.",
    status: "Pilot Confirmatory"
  },
  {
    id: "REC-A",
    recommendation: "A. Continue current model unchanged",
    timing: "Not recommended",
    evidenceStrength: "Observed cost-sheet loss: -₹631,513 over 8 weeks (-₹21.52/order)",
    estimatedImpact8wkInr: "-631k per 8 weeks baseline loss (bleeds ~₹3.8M annually)",
    keyAssumptions: "None - observed reality",
    reversibility: "N/A",
    customerRisk: "None",
    evidenceRequiredOrUncertainty: "None",
    decisionRule: "Reject: unsustainable contribution burn without strategic justification.",
    status: "Not Recommended"
  },
  {
    id: "REC-B",
    recommendation: "B. Immediate complete shutdown",
    timing: "Not recommended",
    evidenceStrength: "Premature: no verified evidence that store lease costs can be avoided; unmeasured daytime backlash",
    estimatedImpact8wkInr: "-2.06M to ₹0 depending on avoidable cost share a",
    keyAssumptions: "Assumes leases can be broken immediately without penalty (unlikely)",
    reversibility: "Low: destroys customer habit, rider supply network, and dark store evening workflow",
    customerRisk: "High: customer churn and loss of competitive 24/7 positioning",
    evidenceRequiredOrUncertainty: "Avoidable cost share; spillover to daytime GMV",
    decisionRule: "Reject: do not execute irreversible network destruction before auditing avoidable costs.",
    status: "Not Recommended"
  },
  {
    id: "REC-C",
    recommendation: "C. Extend free delivery to all customers",
    timing: "Not recommended",
    evidenceStrength: "Projection from randomized fee comparison",
    estimatedImpact8wkInr: "-892k per 8 weeks (worsens baseline loss by ₹261k)",
    keyAssumptions: "Control group reacts identically to treatment group",
    reversibility: "Low: hard to claw back once granted to 100% of user base",
    customerRisk: "Low customer risk, high financial risk",
    evidenceRequiredOrUncertainty: "None",
    decisionRule: "Reject: accelerates value destruction by subsidizing inframarginal night volume.",
    status: "Not Recommended"
  }
];

export interface ScenarioCalculationParams {
  feePolicy: 'free_all' | 'status_quo' | 'fee_restored' | 'targeted_segment';
  avoidableStoreCostShare: number; // 0.0 to 1.0 (default 0.5)
  storeDemandRetention: number;    // 0.0 to 1.0 (default 0.5)
  avoidableHourCostShare: number;  // 0.0 to 1.0 (default 0.3)
  hourDemandRetention: number;     // 0.0 to 1.0 (default 0.5)
  storeConsolidation: 'none' | 'gh_2_stores'; // 4 stores closed in Gurugram & Hyderabad
  closeHour03: boolean;
}

export interface ScenarioCalculationResult {
  nightOrdersDelivered: number;
  grossNightGmv: number;
  contributionBeforeStoreCost: number;
  totalNightStoreCost: number;
  netNightOperatingResult: number;
  contributionPerDeliveredOrder: number;
  deltaVsStatusQuo: number;
  verdict: string;
}

export function calculateScenarioImpact(params: ScenarioCalculationParams): ScenarioCalculationResult {
  // Base 8-week status quo (50% subsidized free delivery, 16 stores, 4 hours):
  let baseOrders = 29343;
  let baseContributionBeforeStore = 1429286.57; // ₹48.71/order average
  let baseStoreCost = 2060800.00; // 16 stores * 56 nights * ₹2,300

  // 1. Fee policy effect on unit economics & volume:
  if (params.feePolicy === 'free_all') {
    // 100% free delivery: +14.85% lift across the other half too, but ₹25 fee lost
    baseOrders = Math.round(baseOrders * 1.069);
    baseContributionBeforeStore -= 261000;
  } else if (params.feePolicy === 'fee_restored') {
    // ₹25 fee reinstated for subsidised half: volume drops by ~13% on subsidised arm (~1,900 orders)
    // but revenue increases by ₹25 on ~13,800 orders = net gain +₹263,000
    baseOrders -= 1900;
    baseContributionBeforeStore += 263000;
  } else if (params.feePolicy === 'targeted_segment') {
    // targeted 5,978 users: modest lift +₹100k
    baseContributionBeforeStore += 100000;
  }

  const unitMargin = baseContributionBeforeStore / baseOrders;

  // 2. Store Consolidation Effect (Gurugram & Hyderabad down to 2 stores each = 4 stores closed at night):
  let storeCostSavings = 0;
  let ordersLostFromStores = 0;

  if (params.storeConsolidation === 'gh_2_stores') {
    // 4 night stores out of 16 closed
    const grossStoreCostClosed = 4 * 56 * 2300; // ₹515,200
    storeCostSavings += grossStoreCostClosed * params.avoidableStoreCostShare;

    // Displaced orders: Gurugram & Hyderabad had 10,300 orders across 8 stores (~1,287/store).
    // 4 stores hold ~5,150 orders.
    const displacedStoreOrders = 5150;
    const retainedStoreOrders = displacedStoreOrders * params.storeDemandRetention;
    ordersLostFromStores = displacedStoreOrders - retainedStoreOrders;
  }

  // 3. Hour 03:00 Closure Effect:
  let hourCostSavings = 0;
  let ordersLostFromHour = 0;

  if (params.closeHour03) {
    // 1/4 of operating hours closed
    const grossHourCost = baseStoreCost * 0.25; // ₹515,200
    hourCostSavings += grossHourCost * params.avoidableHourCostShare;

    // Hour 03 holds 2,935 orders (~10% of total)
    const displacedHourOrders = 2935;
    const retainedHourOrders = displacedHourOrders * params.hourDemandRetention;
    ordersLostFromHour = displacedHourOrders - retainedHourOrders;
  }

  const totalOrdersLost = Math.round(ordersLostFromStores + ordersLostFromHour);
  const finalOrders = Math.max(1, baseOrders - totalOrdersLost);
  const finalContributionBeforeStore = baseContributionBeforeStore - (totalOrdersLost * unitMargin);
  const finalStoreCost = baseStoreCost - storeCostSavings - hourCostSavings;
  const netNightOperatingResult = finalContributionBeforeStore - finalStoreCost;
  const contributionPerDeliveredOrder = netNightOperatingResult / finalOrders;
  const deltaVsStatusQuo = netNightOperatingResult - (-631513.43);

  let verdict = "Net Negative";
  if (netNightOperatingResult > 0) {
    verdict = "Profitable Operations";
  } else if (deltaVsStatusQuo > 400000) {
    verdict = "Significant Deficit Reduction";
  } else if (deltaVsStatusQuo > 150000) {
    verdict = "Moderate Deficit Reduction";
  }

  return {
    nightOrdersDelivered: finalOrders,
    grossNightGmv: finalOrders * 475.08,
    contributionBeforeStoreCost: finalContributionBeforeStore,
    totalNightStoreCost: finalStoreCost,
    netNightOperatingResult,
    contributionPerDeliveredOrder,
    deltaVsStatusQuo,
    verdict
  };
}
