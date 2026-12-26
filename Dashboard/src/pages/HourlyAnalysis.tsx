import React, { useState } from 'react';
import { 
  Clock, 
  AlertTriangle, 
  TrendingDown, 
  Info, 
  Sliders, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert,
  Building,
  HelpCircle
} from 'lucide-react';
import { 
  HOURLY_NIGHT_DATA, 
  HOURLY_METHODOLOGY_NOTE, 
  HOUR_03_DECISION_THRESHOLDS 
} from '../data/hourlyData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  Cell
} from 'recharts';

export const HourlyAnalysis: React.FC = () => {
  // Scenario simulation state for closing hour 03:00–04:00
  const [avoidableShare, setAvoidableShare] = useState<number>(0.30); // 30% avoidable by default
  const [demandRetention, setDemandRetention] = useState<number>(0.50); // 50% orders migrate to earlier hours

  // Calculations for hour 03 closure simulation
  const h3Data = HOURLY_NIGHT_DATA[3]; // 03:00-04:00
  const grossAllocatedCost = h3Data.allocatedStoreCost; // ₹515,200
  const actualSavings = grossAllocatedCost * avoidableShare;

  const displacedOrders = h3Data.orders; // 2,935
  const retainedOrders = displacedOrders * demandRetention;
  const lostOrders = displacedOrders - retainedOrders;
  const unitContributionBeforeStore = h3Data.contributionBeforeStorePerOrder; // ₹39.38
  const lostMargin = lostOrders * unitContributionBeforeStore;

  const netHour3Benefit = actualSavings - lostMargin;

  return (
    <div className="space-y-6 pb-12 font-sans text-stone-900">
      {/* Editorial Header */}
      <div className="bg-white border border-stone-200 p-6 lg:p-7 rounded-sm shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
              <span>03 · Temporal Concentration & Operating Schedule</span>
              <span className="text-stone-300">|</span>
              <span>56 Post-Launch Nights</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-serif font-bold text-[#091122] tracking-tight mt-2">
              42% of Night Orders Peak at Midnight; Hour 03:00 Generates Heavy Accounting Losses
            </h1>
            <p className="text-xs lg:text-sm text-stone-600 mt-2.5 leading-relaxed">
              Customer demand concentrates sharply in the first hour of overnight service: 12,324 orders at midnight decay to 2,935 orders between 03:00 and 04:00. While every hour generates positive transaction margin before store overhead (+₹39.38 to +₹50.20 per order), allocating ₹515,200 in fixed store overhead across thin 03:00 volume creates an apparent accounting deficit of <span className="font-semibold text-rose-800 font-mono">-₹136.16 per delivered order</span>.
            </p>
          </div>

          <div className="p-4 bg-amber-50/80 border border-amber-200/90 rounded-sm text-stone-800 text-xs shrink-0 lg:max-w-xs self-start">
            <div className="font-semibold flex items-center gap-1.5 text-amber-900 text-xs font-mono uppercase tracking-wide">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              Accounting Allocation Rule
            </div>
            <p className="text-[11px] text-amber-950 mt-1.5 leading-relaxed font-sans">
              "{HOURLY_METHODOLOGY_NOTE}"
            </p>
          </div>
        </div>
      </div>

      {/* 4 Hourly Slot Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {HOURLY_NIGHT_DATA.map((hour, idx) => {
          const isProfitable = hour.fullyAllocatedContribution > 0;
          const storeDragPerOrd = hour.allocatedStoreCost / hour.orders;
          return (
            <div key={hour.hourSlot} className="bg-white border border-stone-200 p-5 rounded-sm shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                  <span className="font-mono font-bold text-[#091122] text-sm flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                    {hour.hourSlot} IST
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-stone-100 text-stone-600 font-medium">
                    {hour.orderSharePct.toFixed(1)}% Volume
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-stone-500 font-mono uppercase block">Delivered Orders</span>
                    <span className="text-xl font-bold font-mono tabular-nums text-stone-900 mt-0.5 block">
                      {hour.orders.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-500 font-mono uppercase block">AOV</span>
                    <span className="text-xl font-bold font-mono tabular-nums text-stone-900 mt-0.5 block">
                      ₹{hour.aov.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 text-[11px] space-y-1.5">
                <div className="flex justify-between items-center text-stone-600">
                  <span>Pre-Store CM / Ord:</span>
                  <span className="font-mono tabular-nums font-semibold text-[#15803d]">
                    +₹{hour.contributionBeforeStorePerOrder.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center text-stone-600">
                  <span>Allocated Store Drag:</span>
                  <span className="font-mono tabular-nums text-stone-500">
                    -₹{storeDragPerOrd.toFixed(2)}/ord
                  </span>
                </div>
                <div className="flex justify-between items-center pt-1.5 border-t border-stone-100 font-semibold">
                  <span className="text-stone-800">Net Allocated CM:</span>
                  <span className={`font-mono tabular-nums text-xs ${isProfitable ? 'text-[#15803d]' : 'text-[#b91c1c]'}`}>
                    {isProfitable ? '+' : ''}₹{hour.fullyAllocatedPerOrder.toFixed(2)}/ord
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Order Volume Drop-off */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold">
                Hourly Order Concentration (IST)
              </h2>
              <span className="text-[10px] font-mono text-stone-600 bg-stone-100 px-2 py-0.5 rounded-sm">
                29,343 Delivered Orders
              </span>
            </div>
            <p className="text-xs text-stone-500 mb-4">
              Order volume falls 76.2% between the 00:00 midnight peak and the 03:00 trough
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={HOURLY_NIGHT_DATA}
                  margin={{ top: 15, right: 15, left: -10, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="hourSlot" 
                    tick={{ fontSize: 11, fill: '#475569', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 10, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickFormatter={(val) => val.toLocaleString()}
                  />
                  <Tooltip 
                    formatter={(val: any) => [`${Number(val).toLocaleString()} orders`, 'Delivered Orders']}
                    contentStyle={{ backgroundColor: '#091122', borderColor: '#1e293b', color: '#fff', fontSize: '11px', borderRadius: '2px' }}
                  />
                  <Bar dataKey="orders" name="Delivered Orders" fill="#091122" radius={[2, 2, 0, 0]}>
                    {HOURLY_NIGHT_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? '#b91c1c' : '#091122'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-500 flex justify-between font-mono">
            <span>Peak 00:00–01:00: 12,324 orders (42.0%)</span>
            <span className="text-rose-800 font-semibold">Trough 03:00–04:00: 2,935 orders (10.0%)</span>
          </div>
        </div>

        {/* Chart 2: Unit Economics Decomposition */}
        <div className="bg-white border border-stone-200 p-5 rounded-sm shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h2 className="text-xs font-mono uppercase tracking-wider text-stone-500 font-bold">
                Pre-Store CM vs Net Fully Allocated CM (₹ / Order)
              </h2>
              <span className="text-[10px] font-mono text-stone-600 bg-stone-100 px-2 py-0.5 rounded-sm">
                Per-Order Unit Margin
              </span>
            </div>
            <p className="text-xs text-stone-500 mb-4">
              Pre-store unit margins remain positive in all slots; fixed overhead creates the 03:00 deficit
            </p>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={HOURLY_NIGHT_DATA}
                  margin={{ top: 15, right: 15, left: -5, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="hourSlot" 
                    tick={{ fontSize: 11, fill: '#475569', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 10, fill: '#64748b', fontFamily: 'monospace' }} 
                    axisLine={{ stroke: '#cbd5e1' }}
                    tickFormatter={(val) => `₹${val}`}
                  />
                  <Tooltip 
                    formatter={(val: any) => [`₹${Number(val).toFixed(2)}`, '']}
                    contentStyle={{ backgroundColor: '#091122', borderColor: '#1e293b', color: '#fff', fontSize: '11px', borderRadius: '2px' }}
                  />
                  <Legend 
                    wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                    iconSize={10}
                  />
                  <Bar dataKey="contributionBeforeStorePerOrder" name="Pre-Store Unit CM" fill="#15803d" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="fullyAllocatedPerOrder" name="Net Allocated CM" fill="#b91c1c" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-stone-100 text-[11px] text-stone-500 flex justify-between font-mono">
            <span>Rider delivery cost: ₹58.00/order constant</span>
            <span>Allocated 03:00 overhead: ₹175.54/order</span>
          </div>
        </div>
      </div>

      {/* Comprehensive Hourly Financial Table */}
      <div className="bg-white border border-stone-200 rounded-sm shadow-xs overflow-hidden">
        <div className="p-5 border-b border-stone-200 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
              Hourly Performance Ledger (Post-Launch 56 Nights · All 16 Dark Stores)
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Breakdown of volume, revenue, pre-store contribution, allocated overhead, and customer quality metrics
            </p>
          </div>
          <span className="text-[11px] font-mono text-stone-500 self-start sm:self-auto">
            Denominators verified against official dataset
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-[11px] font-mono uppercase text-stone-600">
                <th className="py-2.5 px-4 font-semibold">Hour Slot (IST)</th>
                <th className="py-2.5 px-3 text-right font-semibold">Orders</th>
                <th className="py-2.5 px-3 text-right font-semibold">Share %</th>
                <th className="py-2.5 px-3 text-right font-semibold">Gross GMV</th>
                <th className="py-2.5 px-3 text-right font-semibold">AOV</th>
                <th className="py-2.5 px-3 text-right font-semibold">Pre-Store CM</th>
                <th className="py-2.5 px-3 text-right font-semibold">Pre-Store CM/Ord</th>
                <th className="py-2.5 px-3 text-right font-semibold">Allocated Store Cost</th>
                <th className="py-2.5 px-3 text-right font-semibold">Net Allocated CM</th>
                <th className="py-2.5 px-3 text-right font-semibold">Net CM/Ord</th>
                <th className="py-2.5 px-3 text-right font-semibold">On-Time %</th>
                <th className="py-2.5 px-4 text-right font-semibold">Refund %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-sans">
              {HOURLY_NIGHT_DATA.map((hour) => (
                <tr key={hour.hourSlot} className="hover:bg-stone-50/80 transition-colors">
                  <td className="py-3 px-4 font-mono font-bold text-stone-900">
                    {hour.hourSlot}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-800 font-medium">
                    {hour.orders.toLocaleString()}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-600">
                    {hour.orderSharePct.toFixed(1)}%
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-800">
                    ₹{hour.gmv.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-700">
                    ₹{hour.aov.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-[#15803d]">
                    +₹{hour.contributionBeforeStore.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-[#15803d]">
                    +₹{hour.contributionBeforeStorePerOrder.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-500">
                    -₹{hour.allocatedStoreCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums font-bold ${
                    hour.fullyAllocatedContribution < 0 ? 'text-[#b91c1c]' : 'text-[#15803d]'
                  }`}>
                    {hour.fullyAllocatedContribution > 0 ? '+' : ''}₹{hour.fullyAllocatedContribution.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </td>
                  <td className={`py-3 px-3 text-right font-mono tabular-nums font-semibold ${
                    hour.fullyAllocatedPerOrder < 0 ? 'text-[#b91c1c]' : 'text-[#15803d]'
                  }`}>
                    {hour.fullyAllocatedPerOrder > 0 ? '+' : ''}₹{hour.fullyAllocatedPerOrder.toFixed(2)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono tabular-nums text-stone-700">
                    {hour.onTimePct.toFixed(1)}%
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums text-stone-700">
                    {hour.refundRatePct.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-stone-50 font-mono text-xs font-bold text-stone-900 border-t border-stone-200">
                <td className="py-3 px-4">TOTAL (00:00–04:00)</td>
                <td className="py-3 px-3 text-right tabular-nums">29,343</td>
                <td className="py-3 px-3 text-right tabular-nums">100.0%</td>
                <td className="py-3 px-3 text-right tabular-nums">₹15,082,107</td>
                <td className="py-3 px-3 text-right tabular-nums">₹514.00</td>
                <td className="py-3 px-3 text-right tabular-nums text-[#15803d]">+₹1,429,334</td>
                <td className="py-3 px-3 text-right tabular-nums text-[#15803d]">+₹48.71</td>
                <td className="py-3 px-3 text-right tabular-nums text-stone-600">-₹2,060,800</td>
                <td className="py-3 px-3 text-right tabular-nums text-[#b91c1c]">-₹631,466</td>
                <td className="py-3 px-3 text-right tabular-nums text-[#b91c1c]">-₹21.52</td>
                <td className="py-3 px-3 text-right tabular-nums">87.7%</td>
                <td className="py-3 px-4 text-right tabular-nums">2.01%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Interactive Scenario 5 Explorer: Closing Hour 03:00–04:00 */}
      <div className="bg-[#091122] text-white p-6 lg:p-7 rounded-sm border border-stone-800 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-stone-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-wider uppercase text-amber-400 font-semibold">
                SCENARIO 5 SENSITIVITY EXPLORER
              </span>
              <span className="text-stone-400 text-xs">|</span>
              <span className="text-xs text-stone-300 font-medium">Closing Operating Schedule at 03:00 IST</span>
            </div>
            <h2 className="text-xl lg:text-2xl font-serif font-bold text-white mt-1">
              Test Hourly Cost Avoidability & Demand Migration Assumptions
            </h2>
            <p className="text-xs text-stone-300 mt-1.5 max-w-2xl leading-relaxed">
              Terminating night service at 03:00 saves cash only if store overhead can actually be eliminated (<span className="text-amber-300 font-mono">a_hour</span>) and displaced orders shift to earlier hours (<span className="text-amber-300 font-mono">r_hour</span>).
            </p>
          </div>

          <div className="p-4 bg-stone-900 border border-stone-800 rounded-sm text-right shrink-0">
            <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block">Projected 8-Wk Benefit</span>
            <span className={`text-2xl font-mono font-bold block mt-0.5 ${netHour3Benefit >= 0 ? 'text-[#4ade80]' : 'text-rose-400'}`}>
              {netHour3Benefit >= 0 ? '+' : ''}₹{netHour3Benefit.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-[10px] text-stone-400 font-mono block mt-1">
              Actual Savings: ₹{actualSavings.toFixed(0)} | Lost CM: ₹{lostMargin.toFixed(0)}
            </span>
          </div>
        </div>

        {/* Independent Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Slider 1: Avoidable Cost Share */}
          <div className="bg-stone-900/80 p-5 rounded-sm border border-stone-800">
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="avoidable-share-slider" className="font-semibold text-stone-200 text-xs font-mono">
                1. Avoidable Overhead Share (a_hour)
              </label>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {(avoidableShare * 100).toFixed(0)}%
              </span>
            </div>
            <p className="text-[11px] text-stone-400 mb-3">
              Share of ₹515,200 allocated 03:00 store overhead that can actually be eliminated (e.g. earlier rider shift release, utilities).
            </p>
            <input
              id="avoidable-share-slider"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={avoidableShare}
              onChange={(e) => setAvoidableShare(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-2">
              <span>0% (Sunk fixed overhead)</span>
              <span className="text-amber-400 font-semibold">Break-even: 34% (if r=0)</span>
              <span>100% (Fully avoidable)</span>
            </div>
          </div>

          {/* Slider 2: Demand Retention */}
          <div className="bg-stone-900/80 p-5 rounded-sm border border-stone-800">
            <div className="flex justify-between items-center mb-1">
              <label htmlFor="demand-retention-slider" className="font-semibold text-stone-200 text-xs font-mono">
                2. Hourly Demand Retention (r_hour)
              </label>
              <span className="font-mono text-amber-400 font-bold text-sm">
                {(demandRetention * 100).toFixed(0)}%
              </span>
            </div>
            <p className="text-[11px] text-stone-400 mb-3">
              Share of 2,935 orders placed at 03:00 that shift to earlier hours (00:00–02:59) rather than abandoning Zippto entirely.
            </p>
            <input
              id="demand-retention-slider"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={demandRetention}
              onChange={(e) => setDemandRetention(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-stone-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-2">
              <span>0% (All 2,935 orders lost)</span>
              <span>50% (1,468 shift earlier)</span>
              <span>100% (Zero demand lost)</span>
            </div>
          </div>
        </div>

        {/* Validated Decision Thresholds Summary */}
        <div className="mt-6 pt-5 border-t border-stone-800">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
              Validated Decision Thresholds (V3.2.1 Audit §1 & §4)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-stone-300 font-mono text-xs">
            <div className="p-3 bg-stone-900 rounded-sm border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Zero Retention (r = 0):</span>
              <span className="text-white font-bold block mt-0.5">Beats fee-only if a &ge; 0.34</span>
              <span className="text-[10px] text-stone-400 block mt-0.5">Requires ₹175.2k actual savings</span>
            </div>

            <div className="p-3 bg-stone-900 rounded-sm border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Half Migrate (r = 0.50):</span>
              <span className="text-white font-bold block mt-0.5">Beats fee-only if a &ge; 0.18</span>
              <span className="text-[10px] text-stone-400 block mt-0.5">Requires ₹92.7k actual savings</span>
            </div>

            <div className="p-3 bg-stone-900 rounded-sm border border-stone-800">
              <span className="text-stone-400 block text-[10px] uppercase">Full Migrate (r = 1.00):</span>
              <span className="text-white font-bold block mt-0.5">Beats fee-only if a &ge; 0.01</span>
              <span className="text-[10px] text-stone-400 block mt-0.5">Any non-zero saving yields gain</span>
            </div>
          </div>

          <p className="text-[11px] text-stone-400 mt-3 leading-relaxed font-sans">
            {HOUR_03_DECISION_THRESHOLDS.caveat} Dark store labor contracts and delivery partner shift lengths must be audited to verify whether dark stores can be physically closed 1 hour early without paying idle hours.
          </p>
        </div>
      </div>
    </div>
  );
};
