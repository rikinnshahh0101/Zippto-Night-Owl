import React from 'react';
import { 
  FlaskConical, 
  AlertTriangle, 
  CheckCircle2, 
  Scale, 
  Clock, 
  ShieldAlert, 
  Layers,
  ArrowRight,
  TrendingDown,
  Info
} from 'lucide-react';
import { 
  EXPERIMENT_ARMS, 
  EXPERIMENT_RESULTS, 
  WEEKLY_EXPERIMENT_TRAJECTORY, 
  HOLDBACK_DECISION_DESIGN 
} from '../data/experimentData';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

export const Experiment: React.FC = () => {
  const { freeDelivery, control } = EXPERIMENT_ARMS;

  // Statistical Confidence Intervals for Forest Plot
  const CI_DATA = [
    {
      metric: "Night-Only Contribution Diff",
      estimate: -12.48,
      lower: -14.16,
      upper: -10.80,
      pVal: "< 0.001",
      holmP: "< 0.005",
      status: "Robust Negative (p < 0.001)",
      interpretation: "Free delivery unconditionally destroys unit night contribution by giving away delivery fees on existing orders."
    },
    {
      metric: "Daytime Contribution Diff",
      estimate: 5.01,
      lower: -0.80,
      upper: 10.82,
      pVal: "0.092",
      holmP: "0.184",
      status: "Not Significant (p = 0.092)",
      interpretation: "Positive daytime spillover includes zero in 95% CI; cannot be distinguished from random noise."
    },
    {
      metric: "Total Customer Contribution Diff",
      estimate: -7.47,
      lower: -13.77,
      upper: -1.16,
      pVal: "0.020",
      holmP: "0.102",
      status: "Fragile (Holm p = 0.102)",
      interpretation: "Fails multiple testing correction at 5% familywise alpha; cannot claim net business incrementality."
    }
  ];

  return (
    <div className="space-y-6 pb-12 font-sans text-stone-900">
      {/* Editorial Header */}
      <div className="bg-white border border-stone-200 p-6 lg:p-7 rounded-sm shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
              <span>04 · Randomized Controlled Trial Analysis</span>
              <span className="text-stone-300">|</span>
              <span>42,000 Assigned Users · 8 Post-Launch Weeks</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-serif font-bold text-[#091122] tracking-tight mt-2">
              Does Free Delivery Create Incremental Value?
            </h1>
            <p className="text-xs lg:text-sm text-stone-600 mt-2.5 leading-relaxed">
              Evaluating the 50/50 randomized trial testing a 100% night delivery fee waiver against the standard ₹25 delivery fee. Free delivery generated a <span className="font-semibold text-stone-900">+14.85% lift in night orders per assigned user</span>, but reduced net total customer contribution by <span className="font-semibold text-[#b91c1c] font-mono">-₹7.47 per user</span> over 8 weeks because 87.07% of waived deliveries were inframarginal orders that would have occurred at full price.
            </p>
          </div>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-sm text-stone-800 text-xs shrink-0 lg:max-w-xs self-start">
            <span className="font-mono text-[10px] uppercase text-stone-500 block">Total Customer Margin Impact</span>
            <span className="font-mono font-bold text-2xl text-[#b91c1c] mt-0.5 block">-₹7.47 / user</span>
            <span className="text-[11px] text-stone-500 font-mono block mt-1">Welch 95% CI: [-₹13.77, -₹1.16]</span>
            <span className="text-[10px] text-stone-400 block mt-0.5">Holm-adjusted p = 0.102 (fragile)</span>
          </div>
        </div>
      </div>

      {/* Head-to-Head RCT Trial Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Arm A: Free Delivery (Treatment) */}
        <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-sm border border-amber-200">
                  Treatment Arm (50% Allocation)
                </span>
                <h2 className="text-base font-bold text-stone-900 mt-1 font-serif">
                  {freeDelivery.name}
                </h2>
              </div>
              <div className="text-right font-mono">
                <span className="font-bold text-lg text-stone-900 block">{freeDelivery.assignedUsers.toLocaleString()}</span>
                <span className="text-[10px] text-stone-500 block">Assigned ITT Users</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 my-4 text-xs font-mono">
              <div className="p-3 bg-stone-50 rounded-sm border border-stone-100">
                <span className="text-[10px] text-stone-500 block uppercase">Night Orders</span>
                <span className="text-base font-bold text-stone-900 mt-0.5 block">{freeDelivery.deliveredNightOrders.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-stone-50 rounded-sm border border-stone-100">
                <span className="text-[10px] text-stone-500 block uppercase">Orders / User</span>
                <span className="text-base font-bold text-[#15803d] mt-0.5 block">{freeDelivery.nightOrdersPerAssignedUser.toFixed(4)}</span>
              </div>
              <div className="p-3 bg-stone-50 rounded-sm border border-stone-100">
                <span className="text-[10px] text-stone-500 block uppercase">Active Night Users</span>
                <span className="text-base font-bold text-stone-900 mt-0.5 block">{freeDelivery.activeNightUsers.toLocaleString()} (21.5%)</span>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between items-center text-stone-600">
                <span>Delivery Fee Charged:</span>
                <span className="font-mono font-semibold text-stone-900">₹0.00 / order (100% Waived)</span>
              </div>
              <div className="flex justify-between items-center text-stone-600">
                <span>Night Contribution / Assigned User:</span>
                <span className="font-mono font-semibold text-stone-800">₹{freeDelivery.nightContributionPerAssignedUser.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-stone-600">
                <span>Daytime Contribution / Assigned User:</span>
                <span className="font-mono font-semibold text-stone-800">₹{freeDelivery.dayContributionPerAssignedUser.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-stone-100 font-bold text-stone-900">
                <span>Total Customer Contribution / Assigned User:</span>
                <span className="font-mono text-sm">₹{freeDelivery.totalContributionPerAssignedUser.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-500">
            Total fee subsidies absorbed: ₹393,850 across 15,754 night deliveries
          </div>
        </div>

        {/* Arm B: Standard ₹25 Fee (Control) */}
        <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-stone-600 font-semibold bg-stone-100 px-2 py-0.5 rounded-sm border border-stone-200">
                  Control Arm (50% Allocation)
                </span>
                <h2 className="text-base font-bold text-stone-900 mt-1 font-serif">
                  {control.name}
                </h2>
              </div>
              <div className="text-right font-mono">
                <span className="font-bold text-lg text-stone-900 block">{control.assignedUsers.toLocaleString()}</span>
                <span className="text-[10px] text-stone-500 block">Assigned ITT Users</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 my-4 text-xs font-mono">
              <div className="p-3 bg-stone-50 rounded-sm border border-stone-100">
                <span className="text-[10px] text-stone-500 block uppercase">Night Orders</span>
                <span className="text-base font-bold text-stone-900 mt-0.5 block">{control.deliveredNightOrders.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-stone-50 rounded-sm border border-stone-100">
                <span className="text-[10px] text-stone-500 block uppercase">Orders / User</span>
                <span className="text-base font-bold text-stone-900 mt-0.5 block">{control.nightOrdersPerAssignedUser.toFixed(4)}</span>
              </div>
              <div className="p-3 bg-stone-50 rounded-sm border border-stone-100">
                <span className="text-[10px] text-stone-500 block uppercase">Active Night Users</span>
                <span className="text-base font-bold text-stone-900 mt-0.5 block">{control.activeNightUsers.toLocaleString()} (21.2%)</span>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2">
              <div className="flex justify-between items-center text-stone-600">
                <span>Delivery Fee Charged:</span>
                <span className="font-mono font-semibold text-stone-900">₹25.00 / order (Standard)</span>
              </div>
              <div className="flex justify-between items-center text-stone-600">
                <span>Night Contribution / Assigned User:</span>
                <span className="font-mono font-semibold text-[#15803d]">+₹{control.nightContributionPerAssignedUser.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-stone-600">
                <span>Daytime Contribution / Assigned User:</span>
                <span className="font-mono font-semibold text-stone-800">₹{control.dayContributionPerAssignedUser.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-stone-100 font-bold text-stone-900">
                <span>Total Customer Contribution / Assigned User:</span>
                <span className="font-mono text-sm text-[#15803d]">+₹{control.totalContributionPerAssignedUser.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] text-stone-500">
            Total delivery fee collected: ₹342,925 on 13,717 delivered night orders
          </div>
        </div>
      </div>

      {/* Forest Plot & Statistical Robustness Audit */}
      <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-stone-200">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
              Treatment Effects & Statistical Robustness (Forest Plot)
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Welch two-sided 95% Confidence Intervals for Treatment minus Control difference per assigned user (₹)
            </p>
          </div>
          <span className="text-[11px] font-mono text-stone-500">
            Alpha = 0.05 · Two-Sided Welch t-test
          </span>
        </div>

        <div className="space-y-4 my-5">
          {CI_DATA.map((item, idx) => {
            // Scale: -20 to +15 (Range: 35)
            const minVal = -20;
            const maxVal = 15;
            const range = maxVal - minVal;
            const leftPct = Math.max(0, Math.min(100, ((item.lower - minVal) / range) * 100));
            const rightPct = Math.max(0, Math.min(100, ((item.upper - minVal) / range) * 100));
            const pointPct = Math.max(0, Math.min(100, ((item.estimate - minVal) / range) * 100));
            const zeroPct = ((0 - minVal) / range) * 100;

            const isNegative = item.estimate < 0;

            return (
              <div key={idx} className="p-4 bg-stone-50/70 rounded-sm border border-stone-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2 text-xs">
                  <span className="font-bold text-stone-900 font-mono">{item.metric}</span>
                  <div className="flex items-center gap-2.5 font-mono text-[11px]">
                    <span className="font-bold text-stone-900">
                      {item.estimate > 0 ? `+₹${item.estimate.toFixed(2)}` : `-₹${Math.abs(item.estimate).toFixed(2)}`}
                    </span>
                    <span className="text-stone-500">[95% CI: {item.lower.toFixed(2)}, {item.upper.toFixed(2)}]</span>
                    <span className={`px-2 py-0.5 rounded-sm text-[10px] font-medium border ${
                      item.status.includes('Robust') ? 'bg-red-50 text-rose-800 border-red-200' :
                      item.status.includes('Fragile') ? 'bg-amber-50 text-amber-800 border-amber-200' :
                      'bg-stone-100 text-stone-700 border-stone-300'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Horizontal Forest Plot Bar */}
                <div className="relative h-6 bg-stone-200/70 rounded-sm flex items-center px-2">
                  {/* Zero reference line */}
                  <div 
                    className="absolute top-0 bottom-0 w-0.5 bg-stone-400 z-10" 
                    style={{ left: `${zeroPct}%` }}
                    title="Zero Effect Line"
                  />

                  {/* Confidence Interval Span */}
                  <div 
                    className={`absolute h-2 rounded-sm ${isNegative ? 'bg-rose-600' : 'bg-emerald-600'}`}
                    style={{ 
                      left: `${leftPct}%`, 
                      width: `${Math.max(2, rightPct - leftPct)}%` 
                    }}
                  />

                  {/* Point Estimate Dot */}
                  <div 
                    className={`absolute w-3 h-3 rounded-full border-2 border-white shadow-xs z-20 ${isNegative ? 'bg-[#b91c1c]' : 'bg-[#15803d]'}`}
                    style={{ left: `calc(${pointPct}% - 6px)` }}
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono text-stone-500 mt-2">
                  <span>-₹20.00</span>
                  <span className="font-semibold text-stone-700">
                    Unadjusted p = {item.pVal} | Holm-adjusted p = {item.holmP}
                  </span>
                  <span>+₹15.00</span>
                </div>

                <p className="text-[11px] text-stone-600 mt-2 font-sans leading-relaxed">
                  {item.interpretation}
                </p>
              </div>
            );
          })}
        </div>

        <div className="p-4 bg-amber-50/70 border border-amber-200/90 rounded-sm text-stone-800 text-xs space-y-1.5">
          <div className="font-semibold text-amber-950 font-mono uppercase tracking-wide flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0" />
            Mandatory Statistical Governance Rule (Final Reporting Audit, Section 4)
          </div>
          <p className="text-[11px] text-stone-700 leading-relaxed font-sans">
            "Night-only contribution loss (-₹12.48, p &lt; 0.001) is strongly significant. Total contribution difference (-₹7.47) has an unadjusted p = 0.020, but after Holm multiplicity adjustment across endpoints, p = 0.102. Because the outcome hierarchy was not pre-registered, the total customer gain from free delivery cannot be claimed. Leadership must treat total customer contribution impact as fragile."
          </p>
        </div>
      </div>

      {/* Inframarginal Economics & Novelty Decay Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inframarginal Decomposition */}
        <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
                Inframarginal Order Decomposition
              </h2>
              <span className="text-[10px] font-mono text-stone-500 bg-stone-100 px-2 py-0.5 rounded-sm">
                Economic Deadweight
              </span>
            </div>

            <div className="mt-4 p-4 bg-stone-50 rounded-sm border border-stone-200">
              <span className="text-[10px] font-mono uppercase tracking-wider text-stone-500 block">Inframarginal Subsidies Given Away</span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-3xl font-bold font-mono text-[#b91c1c]">87.07%</span>
                <span className="text-xs text-stone-600 font-medium">of free night orders</span>
              </div>
              <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                Of the 15,754 night deliveries placed under free delivery, counterfactual control demand indicates that <span className="font-mono font-bold text-stone-900">13,717 orders</span> would have occurred anyway at the full ₹25 fee.
              </p>
            </div>

            <div className="mt-4 space-y-2 text-xs">
              <div className="flex justify-between items-center text-stone-600">
                <span>Incremental Night Orders Generated:</span>
                <span className="font-mono font-bold text-[#15803d]">+2,037 orders (12.93%)</span>
              </div>
              <div className="flex justify-between items-center text-stone-600">
                <span>Total Fee Subsidies Waived:</span>
                <span className="font-mono font-semibold text-stone-800">₹393,850</span>
              </div>
              <div className="flex justify-between items-center text-stone-600">
                <span>Inframarginal Subsidy Leakage:</span>
                <span className="font-mono font-bold text-[#b91c1c]">₹342,925 (87.07%)</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-stone-100 text-stone-800 font-semibold">
                <span>Implied Ratio per Incremental Order:</span>
                <span className="font-mono font-bold text-[#b91c1c]">-₹77.30 / order</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 text-[10px] text-stone-500 font-mono">
            *Reconciliation note: -₹77.30 is a population counterfactual ratio (-₹157,458 / 2,037 incremental orders), not the marginal accounting cost of a single delivery drop.
          </div>
        </div>

        {/* Weekly Lift Trajectory (Novelty Decay) */}
        <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
                  Weekly Lift Trajectory (Weeks 9–16)
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Order lift declines as promotional novelty and customer curiosity subside
                </p>
              </div>
              <span className="text-[10px] font-mono text-stone-500 bg-stone-100 px-2 py-0.5 rounded-sm">
                Novelty Decay
              </span>
            </div>

            <div className="h-56 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={WEEKLY_EXPERIMENT_TRAJECTORY}
                  margin={{ top: 10, right: 20, left: -10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="week" 
                    tick={{ fontSize: 10, fill: '#475569', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 10, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                    domain={[0, 25]}
                    tickFormatter={(val) => `${val}%`}
                  />
                  <Tooltip 
                    formatter={(val: any) => [`${Number(val).toFixed(1)}%`, 'Night Order Lift']}
                    contentStyle={{ backgroundColor: '#091122', borderColor: '#1e293b', color: '#fff', fontSize: '11px', borderRadius: '2px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="liftPct" 
                    name="Night Order Lift %" 
                    stroke="#091122" 
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: '#091122' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-500 flex justify-between font-mono">
            <span>Launch Week 9: +22.4% order lift</span>
            <span className="text-stone-700 font-semibold">Week 16: +9.4% order lift</span>
          </div>
        </div>
      </div>

      {/* Pre-Registered 4-Week 10% Withdrawal Holdback Protocol */}
      <div className="bg-[#091122] text-white p-6 lg:p-7 rounded-sm border border-stone-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-stone-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-wider uppercase text-amber-400 font-semibold">
                RECOMMENDED OPERATIONAL PROTOCOL
              </span>
              <span className="text-stone-400 text-xs">|</span>
              <span className="text-xs text-stone-300 font-medium">Pre-Registered Fee Restoration</span>
            </div>
            <h2 className="text-xl lg:text-2xl font-serif font-bold text-white mt-1">
              {HOLDBACK_DECISION_DESIGN.name}
            </h2>
            <p className="text-xs text-stone-300 mt-1.5 max-w-2xl leading-relaxed">
              Restore the standard ₹25 delivery fee across 90% of night users while retaining a randomized 10% holdback group (subsidized) to empirically verify that fee restoration does not cause net customer churn.
            </p>
          </div>

          <div className="p-4 bg-stone-900 border border-stone-800 rounded-sm text-right shrink-0">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">Expected Night Margin Gain</span>
            <span className="text-2xl font-mono font-bold text-[#4ade80] block mt-0.5">+₹6.20 / user</span>
            <span className="text-[10px] text-stone-400 font-mono block mt-1">
              4-Week Window · 4,200 Holdback Users
            </span>
          </div>
        </div>

        {/* 3 Outcome Guardrail Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 text-xs font-mono">
          <div className="p-4 bg-stone-900 rounded-sm border border-stone-800">
            <span className="text-[10px] text-stone-400 uppercase block">1. Primary Outcome (Decisive)</span>
            <span className="text-sm font-bold text-white mt-1 block">Night Contribution / User</span>
            <p className="text-[11px] text-stone-400 mt-2 font-sans leading-relaxed">
              Expected difference: <span className="text-[#4ade80] font-mono font-semibold">+₹6.20</span> over 4 weeks (SE 1.22). Minimum detectable effect at 80% power: <span className="font-mono text-white">3.4</span>.
            </p>
          </div>

          <div className="p-4 bg-stone-900 rounded-sm border border-stone-800">
            <span className="text-[10px] text-stone-400 uppercase block">2. Secondary Outcome (Reported)</span>
            <span className="text-sm font-bold text-white mt-1 block">Total Contribution / User</span>
            <p className="text-[11px] text-stone-400 mt-2 font-sans leading-relaxed">
              Expected difference: <span className="text-stone-200 font-mono">+₹3.70</span> (SE 4.54). Detectable only from <span className="font-mono text-amber-400">12.7</span> (statistical power is only 13%).
            </p>
          </div>

          <div className="p-4 bg-stone-900 rounded-sm border border-stone-800">
            <span className="text-[10px] text-stone-400 uppercase block">3. Safety Guardrail & Harm Bound</span>
            <span className="text-sm font-bold text-rose-400 mt-1 block">Daytime Contribution Delta (&delta;)</span>
            <p className="text-[11px] text-stone-400 mt-2 font-sans leading-relaxed">
              Critical harm threshold: <span className="text-rose-400 font-mono font-semibold">-₹6.20 / user</span> over 4 weeks (the exact threshold that would completely erase night gains).
            </p>
          </div>
        </div>

        {/* Decision Rules Ledger */}
        <div className="mt-6 pt-5 border-t border-stone-800">
          <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold block mb-3">
            Pre-Registered 95% Confidence Interval Decision Rules
          </span>
          <div className="space-y-2 text-xs text-stone-300 font-sans">
            {HOLDBACK_DECISION_DESIGN.confidenceIntervalRules.map((rule, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-2.5 bg-stone-900/60 rounded-sm border border-stone-800/80">
                <span className="font-mono text-amber-400 font-bold text-[11px] shrink-0 mt-0.5">RULE 0{idx + 1}:</span>
                <span className="text-stone-300 text-[11px] leading-relaxed">{rule}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-stone-400 font-mono gap-2">
            <span>Duration to prove daytime non-inferiority: {HOLDBACK_DECISION_DESIGN.durationToProveDaytimeNonInferiority}</span>
            <span className="text-amber-400">{HOLDBACK_DECISION_DESIGN.what4WeeksCannotDetect}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
