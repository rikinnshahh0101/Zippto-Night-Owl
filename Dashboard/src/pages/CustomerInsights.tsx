import React from 'react';
import { 
  Users, 
  Repeat, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Compass, 
  ShieldAlert,
  Clock,
  ArrowRight
} from 'lucide-react';
import { 
  NIGHT_FREQUENCY_DISTRIBUTION, 
  CUSTOMER_BEHAVIOR_METRICS, 
  LATE_EVENING_SEGMENT 
} from '../data/customerInsightsData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

export const CustomerInsights: React.FC = () => {
  return (
    <div className="space-y-6 pb-12 font-sans text-stone-900">
      {/* Editorial Header */}
      <div className="bg-white border border-stone-200 p-6 lg:p-7 rounded-sm shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
              <span>05 · Customer Habituation & Segment Analysis</span>
              <span className="text-stone-300">|</span>
              <span>8 Post-Launch Weeks · 8,968 Active Night Shoppers</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-serif font-bold text-[#091122] tracking-tight mt-2">
              85.72% Night Repeat Dynamics; Late-Evening Subgroup Requires Confirmatory Testing
            </h1>
            <p className="text-xs lg:text-sm text-stone-600 mt-2.5 leading-relaxed">
              Customers who trial midnight-to-4 AM delivery demonstrate strong repeat behavior: 7,687 of 8,968 night shoppers (85.72%) placed 2 or more night orders during the 8-week period. However, claims that night delivery drives daytime habit formation are strictly <span className="font-semibold text-stone-900">observational</span>, and the 21:00 late-evening customer subgroup remains an <span className="font-semibold text-amber-800">unconfirmed hypothesis (familywise p = 0.106)</span>.
            </p>
          </div>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-sm text-stone-800 text-xs shrink-0 lg:max-w-xs self-start">
            <span className="font-mono text-[10px] uppercase text-stone-500 block">Night Repeat Rate (Official Q8)</span>
            <span className="font-mono font-bold text-2xl text-[#15803d] mt-0.5 block">85.72%</span>
            <span className="text-[11px] text-stone-600 font-mono block mt-1">7,687 repeat / 8,968 trialists</span>
            <span className="text-[10px] text-stone-400 block mt-0.5">Asserted exact in 114 test suite</span>
          </div>
        </div>
      </div>

      {/* Triad Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1 */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <span className="text-[10px] font-mono uppercase text-stone-500 font-semibold">Total Night Trialists</span>
              <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded-sm">Base Cohort</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-stone-900">8,968</span>
              <span className="text-xs text-stone-500 font-mono">customers</span>
            </div>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              21.35% of the total 42,000 assigned user population trialed midnight-to-4 AM delivery at least once during the post-launch window.
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-stone-100 text-[10px] font-mono text-stone-500">
            Penetration rate: 21.35% of user base
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <span className="text-[10px] font-mono uppercase text-stone-500 font-semibold">Repeat Habituation (2+ Orders)</span>
              <span className="text-[10px] font-mono bg-emerald-50 text-[#15803d] px-1.5 py-0.5 rounded-sm border border-emerald-200 font-semibold">85.72%</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-[#15803d]">7,687</span>
              <span className="text-xs text-stone-500 font-mono">repeat users</span>
            </div>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              Exceptionally high stickiness: only 1,281 users (14.28%) ordered once and abandoned night service; 61.8% placed 3 or more orders.
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-stone-100 text-[10px] font-mono text-stone-500">
            Churn rate after 1st order: 14.28%
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-stone-100">
              <span className="text-[10px] font-mono uppercase text-stone-500 font-semibold">Daytime Order Frequency</span>
              <span className="text-[10px] font-mono bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded-sm border border-amber-200">Observational</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-bold font-mono text-stone-900">4.28 vs 3.21</span>
              <span className="text-xs text-stone-500 font-mono">orders / user</span>
            </div>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              Night customers place more daytime orders, but this correlation represents customer selection bias rather than causal habit formation.
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-stone-100 text-[10px] font-mono text-stone-500">
            Warning: Correlation &ne; Causation
          </div>
        </div>
      </div>

      {/* Frequency Distribution Chart & Causal Governance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Frequency Distribution Chart */}
        <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
                  Night Customer Order Frequency Distribution
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Distribution of 8,968 night shoppers across order frequency tiers
                </p>
              </div>
              <span className="text-[10px] font-mono text-stone-500 bg-stone-100 px-2 py-0.5 rounded-sm">
                8-Week Total
              </span>
            </div>

            <div className="h-60 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={NIGHT_FREQUENCY_DISTRIBUTION}
                  margin={{ top: 15, right: 15, left: -10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="ordersPlaced" 
                    tick={{ fontSize: 10, fill: '#475569', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 10, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickFormatter={(val) => val.toLocaleString()}
                  />
                  <Tooltip 
                    formatter={(val: any) => [`${Number(val).toLocaleString()} customers`, 'Shoppers']}
                    contentStyle={{ backgroundColor: '#091122', borderColor: '#1e293b', color: '#fff', fontSize: '11px', borderRadius: '2px' }}
                  />
                  <Bar dataKey="customers" name="Customers" fill="#091122" radius={[2, 2, 0, 0]}>
                    {NIGHT_FREQUENCY_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#94a3b8' : '#091122'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-500 flex justify-between font-mono">
            <span>Single-order dropouts: 1,281 (14.28%)</span>
            <span className="text-[#15803d] font-semibold">3+ orders: 5,542 (61.8%)</span>
          </div>
        </div>

        {/* Causal Governance Notice */}
        <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
                Cross-Time Behavior & Causal Governance
              </h2>
              <span className="text-[10px] font-mono text-amber-800 bg-amber-50 px-2 py-0.5 rounded-sm border border-amber-200 font-semibold">
                Strict Causal Boundary
              </span>
            </div>

            <div className="space-y-3.5 text-xs text-stone-700 leading-relaxed mt-4 font-sans">
              <p>
                In post-launch observational data, customers who place night orders average <span className="font-semibold text-stone-900 font-mono">4.28 daytime orders</span>, compared to <span className="font-semibold text-stone-900 font-mono">3.21 daytime orders</span> for daytime-only shoppers.
              </p>

              <div className="p-4 bg-amber-50/80 border border-amber-200/90 rounded-sm text-stone-800 space-y-1.5">
                <div className="font-semibold text-amber-950 font-mono uppercase tracking-wide flex items-center gap-1.5 text-xs">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  Mandatory Non-Causal Interpretation Warning:
                </div>
                <p className="text-[11px] text-amber-950 font-serif italic">
                  "{CUSTOMER_BEHAVIOR_METRICS.observationalWarning}"
                </p>
              </div>

              <p className="text-stone-600 text-[11px]">
                The randomized trial evaluated a delivery fee waiver among users with access to night delivery; it did NOT test turning on night delivery versus keeping the service dark. High daytime volume among night shoppers reflects selection bias: highly engaged grocery power shoppers naturally order across both day and night hours.
              </p>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-100 text-[10px] font-mono text-stone-500">
            Methodological audit rule: Never use observational spillover to justify operational losses.
          </div>
        </div>
      </div>

      {/* Subgroup Deep Dive: 21:00 Late-Evening Segment (5,978 Users) */}
      <div className="bg-[#091122] text-white p-6 lg:p-7 rounded-sm border border-stone-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-stone-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-wider uppercase text-amber-400 font-semibold">
                SUBGROUP EXPLORATION · POST-HOC HYPOTHESIS
              </span>
              <span className="text-stone-400 text-xs">|</span>
              <span className="text-xs text-stone-300 font-medium">Unconfirmed Subgroup Targeting</span>
            </div>
            <h2 className="text-xl lg:text-2xl font-serif font-bold text-white mt-1">
              {LATE_EVENING_SEGMENT.segmentName}
            </h2>
            <p className="text-xs text-stone-300 mt-1 max-w-2xl leading-relaxed">
              Definition: <span className="font-mono text-stone-200">{LATE_EVENING_SEGMENT.definition}</span>
            </p>
          </div>

          <div className="p-4 bg-stone-900 border border-stone-800 rounded-sm text-right shrink-0">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">Eligible Segment Size</span>
            <span className="text-2xl font-mono font-bold text-amber-400 block mt-0.5">
              {LATE_EVENING_SEGMENT.eligibleUsers.toLocaleString()}
            </span>
            <span className="text-[10px] text-stone-400 font-mono block mt-1">
              {LATE_EVENING_SEGMENT.eligibleUserSharePct}% of 42,000 Assigned Users
            </span>
          </div>
        </div>

        {/* Subgroup Financial Ledger Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6 text-xs font-mono">
          <div className="p-4 bg-stone-900 rounded-sm border border-stone-800">
            <span className="text-[10px] text-stone-400 uppercase block">Apparent Total Lift</span>
            <span className="text-lg font-bold text-[#4ade80] block mt-1">
              +₹{LATE_EVENING_SEGMENT.observedTotalContributionLiftPerUser.toFixed(2)} / user
            </span>
            <span className="text-[10px] text-stone-400 block mt-1">Up to +₹147k across pool</span>
          </div>

          <div className="p-4 bg-stone-900 rounded-sm border border-stone-800">
            <span className="text-[10px] text-stone-400 uppercase block">Night-Only Contribution</span>
            <span className="text-lg font-bold text-rose-400 block mt-1">
              -₹{Math.abs(LATE_EVENING_SEGMENT.nightContributionEffect).toFixed(2)} / user
            </span>
            <span className="text-[10px] text-rose-400 block mt-1 font-semibold">Remains Net Deficit!</span>
          </div>

          <div className="p-4 bg-stone-900 rounded-sm border border-stone-800">
            <span className="text-[10px] text-stone-400 uppercase block">Daytime Contribution</span>
            <span className="text-lg font-bold text-[#4ade80] block mt-1">
              +₹{LATE_EVENING_SEGMENT.daytimeContributionEffect.toFixed(2)} / user
            </span>
            <span className="text-[10px] text-stone-400 block mt-1">Drives 100% of apparent gain</span>
          </div>

          <div className="p-4 bg-stone-900 rounded-sm border border-stone-800">
            <span className="text-[10px] text-stone-400 uppercase block">Familywise Error Rate</span>
            <span className="text-lg font-bold text-amber-400 block mt-1">
              p = 0.106
            </span>
            <span className="text-[10px] text-amber-400 block mt-1 font-semibold">Fails 5% alpha threshold</span>
          </div>
        </div>

        {/* Subgroup Governance Rules */}
        <div className="mt-6 pt-5 border-t border-stone-800">
          <div className="flex items-center gap-2 mb-3">
            <ShieldAlert className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              Mandatory Subgroup Governance Rules (V3.2.1 Audit §4 & Matrix Row 2)
            </span>
          </div>

          <div className="space-y-2 text-xs text-stone-300 font-sans">
            {LATE_EVENING_SEGMENT.caveats.map((cav, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-2.5 bg-stone-900/60 rounded-sm border border-stone-800/80">
                <span className="font-mono text-amber-400 font-bold text-[11px] shrink-0 mt-0.5">RULE 0{idx + 1}:</span>
                <span className="text-stone-300 text-[11px] leading-relaxed">{cav}</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] text-stone-400 mt-3 pt-3 border-t border-stone-800 font-mono">
            Confirmatory protocol: A dedicated 12–16 week randomized controlled trial with ~8,864 users per arm is mandatory before deploying capital or marketing spend toward this subgroup.
          </p>
        </div>
      </div>
    </div>
  );
};
