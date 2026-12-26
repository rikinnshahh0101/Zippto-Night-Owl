import React from 'react';
import { 
  AlertCircle, 
  ArrowRight, 
  CheckCircle2, 
  FileText,
  MapPin,
  TrendingDown,
  TrendingUp,
  Layers,
  HelpCircle
} from 'lucide-react';
import { useFilters } from '../context/FilterContext';
import { CITIES_DATA } from '../data/cityEconomicsData';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  ReferenceLine
} from 'recharts';

export const Overview: React.FC = () => {
  const { filters, setCity, setCurrentPage } = useFilters();
  const activeCity = filters.city !== 'all' ? CITIES_DATA.find(c => c.city === filters.city) : null;

  // Authentic Financial Bridge Data (Per Delivered Order)
  const FINANCIAL_BRIDGE = [
    { step: "Goods Margin (22%)", delta: 104.52, running: 104.52, type: "positive", detail: "22% on (GMV ₹475.08 - discounts)" },
    { step: "Delivery Fees", delta: 9.21, running: 113.73, type: "positive", detail: "Blended fee across control/treatment" },
    { step: "Rider Costs", delta: -58.00, running: 55.73, type: "negative", detail: "Night rate (vs ₹34.81 daytime)" },
    { step: "Packaging Cost", delta: -7.00, running: 48.71, type: "negative", detail: "Fixed standard bag & pack fee" },
    { step: "Pre-Store CM", delta: 48.71, running: 48.71, type: "subtotal", detail: "Healthy transaction-level margin" },
    { step: "Store Overhead Drag", delta: -70.23, running: -21.52, type: "negative", detail: "₹2,300/night ÷ 32.7 orders/night" },
    { step: "Net CM / Order", delta: -21.52, running: -21.52, type: "final", detail: "Final operating contribution loss" }
  ];

  // Waterfall Chart Representation (Starts from 0, shows net steps)
  const BRIDGE_CHART_DATA = [
    { name: "Goods Margin", value: 104.52, fill: "#15803d" },
    { name: "Delivery Fees", value: 9.21, fill: "#15803d" },
    { name: "Rider Cost", value: -58.00, fill: "#b91c1c" },
    { name: "Packaging", value: -7.00, fill: "#b91c1c" },
    { name: "Pre-Store CM", value: 48.71, fill: "#0369a1" },
    { name: "Store Overhead", value: -70.23, fill: "#b91c1c" },
    { name: "Net CM / Order", value: -21.52, fill: "#7f1d1d" }
  ];

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* SECTION A: Executive Decision Statement */}
      <section className="bg-white border border-[#e2e0d8] rounded p-6 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase text-slate-500 font-medium">
              <span>BUSINESS CASE EVALUATION</span>
              <span>·</span>
              <span>16-WEEK BASE</span>
              <span>·</span>
              <span>56 POST-LAUNCH NIGHTS</span>
            </div>
            
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#0a1526] tracking-tight mt-1.5 leading-tight">
              "Night demand exists, but the current operating model destroys contribution."
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
              Zippto successfully generated 29,343 delivered orders (16.89% of post-launch volume) and ₹13.94M GMV between 00:00 and 04:00 IST. The underlying grocery transactions generate a sound gross unit margin of <strong className="text-slate-900 font-mono">+₹48.71/order</strong>. However, fixed dark-store night overheads (₹2,300 per store-night) across low order densities cause a total net operating loss of <strong className="text-rose-800 font-mono">-₹631,513.43</strong> (-₹21.52 per delivered order).
            </p>
          </div>

          <div className="bg-[#fbfaf8] border border-[#dcdad3] p-3.5 rounded text-xs shrink-0 lg:w-72">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
              RECOMMENDED STRATEGIC PATH
            </span>
            <div className="text-sm font-bold text-[#0a1526] mt-1 leading-snug">
              Controlled Redesign
            </div>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
              Stage fee withdrawal, protect against backlash with a 10% holdback, and audit avoidable store costs before network closures.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Context Alert if active */}
      {activeCity && (
        <div className="bg-amber-50 border border-amber-200/80 rounded p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-bold text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded">
              FILTER ACTIVE: {activeCity.city.toUpperCase()}
            </span>
            <span className="text-slate-700">
              Orders: <strong className="font-mono text-slate-900">{activeCity.nightOrders.toLocaleString()}</strong> · 
              Pre-Store CM: <strong className="font-mono text-emerald-800">+₹{activeCity.contributionBeforeStorePerOrder.toFixed(2)}</strong> · 
              Net Loss: <strong className="font-mono text-rose-800">₹{activeCity.nightContributionAfterStore.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
            </span>
          </div>
          <button
            onClick={() => setCity('all')}
            className="text-[11px] font-mono text-slate-600 hover:text-slate-900 underline self-start sm:self-center"
          >
            Clear city filter
          </button>
        </div>
      )}

      {/* SECTION B: Three Primary Financial Metrics */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
            Primary Financial Triad (Post-Launch Evaluation Window)
          </h2>
          <span className="text-[11px] font-mono text-slate-400">
            Official 12 Answers Q6
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Net Contribution / Order */}
          <div className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
              1. Night Contribution / Order
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl lg:text-4xl font-bold font-mono text-rose-800 tracking-tight">
                -₹21.52
              </span>
              <span className="text-xs text-slate-500">per delivered order</span>
            </div>
            <div className="mt-3 pt-3 border-t border-[#f0eee6] text-xs text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Daytime Benchmark (Q6):</span>
                <span className="font-mono font-medium text-emerald-800">+₹97.17 / order</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Net Day-to-Night Deficit:</span>
                <span className="font-mono text-rose-800">-₹118.69 / order</span>
              </div>
            </div>
          </div>

          {/* Card 2: Total 8-Week Operating Loss */}
          <div className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
              2. Fully Allocated Night Loss
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl lg:text-4xl font-bold font-mono text-rose-800 tracking-tight">
                -₹631,513.43
              </span>
            </div>
            <div className="mt-3 pt-3 border-t border-[#f0eee6] text-xs text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Total Night Store Cost:</span>
                <span className="font-mono font-medium text-slate-900">-₹2,060,800.00</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Store Base Charged:</span>
                <span className="font-mono">16 stores × 56 nights @ ₹2,300</span>
              </div>
            </div>
          </div>

          {/* Card 3: Contribution Before Store Costs */}
          <div className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
              3. Contribution Before Store Cost
            </span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="text-3xl lg:text-4xl font-bold font-mono text-emerald-800 tracking-tight">
                +₹1,429,286.57
              </span>
            </div>
            <div className="mt-3 pt-3 border-t border-[#f0eee6] text-xs text-slate-600 space-y-1">
              <div className="flex justify-between">
                <span>Pre-Store Unit CM:</span>
                <span className="font-mono font-medium text-emerald-800">+₹48.71 / order</span>
              </div>
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Total Delivered Night Volume:</span>
                <span className="font-mono text-slate-800">29,343 orders (16.89% share)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION C: Clear Financial Bridge (Waterfall) */}
      <section className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#f0eee6]">
          <div>
            <h2 className="text-sm font-bold tracking-tight text-[#0a1526]">
              Financial Bridge: Unit Economics from Basket to Net Contribution (₹ / Order)
            </h2>
            <p className="text-xs text-slate-500">
              Tracing how an average ₹475.08 night basket creates +₹48.71 transaction margin, but terminates at -₹21.52 after store overhead
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            AOV: ₹475.08 (Q4)
          </span>
        </div>

        {/* Bridge Grid / Steps */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 my-4 text-xs">
          {FINANCIAL_BRIDGE.map((item, idx) => (
            <div key={idx} className="p-3 bg-[#fbfaf8] border border-[#e5e3dc] rounded flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider">
                  {item.step}
                </span>
                <span className={`text-base font-bold font-mono mt-1 block ${
                  item.type === 'positive' ? 'text-emerald-800' :
                  item.type === 'subtotal' ? 'text-blue-900 font-extrabold' :
                  item.type === 'final' ? 'text-rose-900 font-extrabold' :
                  'text-rose-800'
                }`}>
                  {item.delta > 0 ? `+₹${item.delta.toFixed(2)}` : `₹${item.delta.toFixed(2)}`}
                </span>
              </div>
              <span className="text-[10px] text-slate-500 mt-2 block leading-snug border-t border-slate-200/60 pt-1">
                {item.detail}
              </span>
            </div>
          ))}
        </div>

        {/* Visual Bar Chart */}
        <div className="h-56 w-full mt-3 pt-3 border-t border-[#f0eee6]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={BRIDGE_CHART_DATA}
              margin={{ top: 10, right: 20, left: 0, bottom: 25 }}
            >
              <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#e5e5e0" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 10, fill: '#475569' }} 
                interval={0}
                height={35}
              />
              <YAxis 
                tick={{ fontSize: 10, fill: '#475569' }} 
                tickFormatter={(val) => `₹${val}`}
              />
              <ReferenceLine y={0} stroke="#94a3b8" />
              <Tooltip 
                formatter={(val: any) => [`₹${Number(val).toFixed(2)}`, 'Component Amount']}
                contentStyle={{ backgroundColor: '#091122', borderColor: '#1e293b', color: '#fff', fontSize: '11px' }}
              />
              <Bar dataKey="value" radius={[2, 2, 0, 0]}>
                {BRIDGE_CHART_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-2 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
          <span>Formula: Net Revenue (22% on goods + fee) - Rider (₹58.00) - Packaging (₹7.00) - Night Store Cost (₹70.23)</span>
          <span className="font-mono text-slate-700">Pre-Store +₹48.71 &rarr; Net -₹21.52</span>
        </div>
      </section>

      {/* SECTION D: City Economics Compact Ranked Table */}
      <section className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#f0eee6]">
          <div>
            <h2 className="text-sm font-bold tracking-tight text-[#0a1526]">
              City Economics: Four-City Ranked Performance Matrix
            </h2>
            <p className="text-xs text-slate-500">
              Ranking from best to worst net contribution margin per delivered night order (Official Q7)
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('city-economics')}
            className="text-xs font-semibold text-[#0a1526] hover:underline flex items-center gap-1 self-start sm:self-center"
          >
            <span>View Full City Analytics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto mt-3">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-[#e2e0d8] bg-[#fbfaf8] text-[10px] font-mono uppercase text-slate-500">
                <th className="py-2.5 px-3">Rank / City</th>
                <th className="py-2.5 px-3 text-right">Night Orders</th>
                <th className="py-2.5 px-3 text-right">Total Net GMV (Q2)</th>
                <th className="py-2.5 px-3 text-right">Pre-Store Unit CM</th>
                <th className="py-2.5 px-3 text-right">Store Overhead</th>
                <th className="py-2.5 px-3 text-right">8-Wk Night Result</th>
                <th className="py-2.5 px-3 text-right">Net CM / Order (Q7)</th>
                <th className="py-2.5 px-3 text-right">Store Density</th>
                <th className="py-2.5 px-3">Density Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0eee6]">
              {CITIES_DATA.map((city) => {
                const isWorst = city.city === 'Hyderabad';
                const isBest = city.city === 'Bengaluru';
                return (
                  <tr key={city.city} className="hover:bg-[#fbfaf8] transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-slate-900 flex items-center gap-1.5">
                      <span className="font-mono text-slate-400 text-[11px]">#{5 - city.rankCmPerOrder}</span>
                      <span>{city.city}</span>
                      {isBest && <span className="text-[9px] font-mono text-emerald-800 bg-emerald-50 px-1 py-0.2 rounded border border-emerald-200">Best</span>}
                      {isWorst && <span className="text-[9px] font-mono text-rose-800 bg-rose-50 px-1 py-0.2 rounded border border-rose-200">Worst (Q7)</span>}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-800">
                      {city.nightOrders.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                      ₹{city.totalNetGmv.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-emerald-800 font-medium">
                      +₹{city.contributionBeforeStorePerOrder.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-rose-800">
                      -₹515,200.00
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-rose-800">
                      ₹{city.nightContributionAfterStore.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className={`py-2.5 px-3 text-right font-mono tabular-nums font-bold ${
                      city.contributionAfterStorePerOrder < -20 ? 'text-rose-800' : 'text-amber-800'
                    }`}>
                      ₹{city.contributionAfterStorePerOrder.toFixed(2)}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                      {city.avgNightOrdersPerStoreNight.toFixed(1)} / night
                    </td>
                    <td className="py-2.5 px-3 text-[11px] text-slate-600">
                      {city.densityStatus === 'Near Break-Even' ? (
                        <span className="text-emerald-800 font-medium">Near Break-Even (~45 drops)</span>
                      ) : (
                        <span className="text-rose-800 font-medium">Critical Deficit (~23 drops)</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-3 text-[11px] text-slate-500 border-t border-[#f0eee6] pt-2 flex flex-wrap items-center justify-between gap-2">
          <span>*Break-even volume: 46.57 orders/store-night in Bengaluru (₹49.39 margin); 47.22 orders/store-night network-wide (₹48.71 margin).</span>
          <span className="font-mono text-slate-600">All cities carry 4 dark stores × 56 nights = 224 store-nights</span>
        </div>
      </section>

      {/* SECTION E: Strategic Recommendation */}
      <section className="bg-[#091122] text-white rounded p-6 shadow-xs border border-[#1a253c]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#1a253c]">
          <div>
            <div className="text-[10px] font-mono tracking-wider uppercase text-amber-400 font-semibold">
              EXECUTIVE BOARD DECISION SUPPORT
            </div>
            <h2 className="text-xl lg:text-2xl font-bold tracking-tight text-white mt-1">
              Recommended Direction: Controlled Redesign rather than Unconditional Expansion or Immediate Shutdown
            </h2>
          </div>

          <button
            onClick={() => setCurrentPage('scenarios')}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-[#091122] font-semibold text-xs rounded transition-colors whitespace-nowrap self-start lg:self-center shrink-0 flex items-center gap-1.5"
          >
            <span>Scenario Simulator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 5-Action Structured Strategic Plan */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mt-4 text-xs">
          <div className="p-3.5 bg-[#060c18] rounded border border-[#1a253c]">
            <span className="font-mono text-[11px] text-amber-400 block font-semibold mb-1">
              01. STAGE FEE WITHDRAWAL
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              End blanket free delivery. Reinstating ₹25 delivery fee recovers <strong className="text-emerald-400 font-mono">+₹263k</strong> (+228k to +299k) over 8 weeks on subsidised volume. Highly reversible.
            </p>
          </div>

          <div className="p-3.5 bg-[#060c18] rounded border border-[#1a253c]">
            <span className="font-mono text-[11px] text-amber-400 block font-semibold mb-1">
              02. 10% SAFETY HOLDBACK
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Maintain a randomised 10% holdback cohort (2,110 users) for 4 weeks. Stop rule triggered if daytime contribution loss exceeds <strong className="text-slate-200 font-mono">₹6.2/user</strong> harm threshold.
            </p>
          </div>

          <div className="p-3.5 bg-[#060c18] rounded border border-[#1a253c]">
            <span className="font-mono text-[11px] text-amber-400 block font-semibold mb-1">
              03. AUDIT AVOIDABLE COSTS
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Obtain dark store leases and night rider contract terms. Do not execute store closures or hour cuts until avoidable share <strong className="text-slate-200 font-mono">a</strong> is verified.
            </p>
          </div>

          <div className="p-3.5 bg-[#060c18] rounded border border-[#1a253c]">
            <span className="font-mono text-[11px] text-amber-400 block font-semibold mb-1">
              04. TEST TARGETED PROMOS
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Conduct prospective RCT for 21:00 late-evening shoppers (5,978 users). Current observational total lift (+₹24.6/user) is unconfirmed (<strong className="text-slate-200 font-mono">familywise p = 0.106</strong>).
            </p>
          </div>

          <div className="p-3.5 bg-[#060c18] rounded border border-[#1a253c]">
            <span className="font-mono text-[11px] text-amber-400 block font-semibold mb-1">
              05. PROTECT REVERSIBILITY
            </span>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Avoid immediate network shutdown. Bengaluru (-₹1.77) and Mumbai (-₹9.41) are near solvency. Premature dark store shutdown burns unrecoverable network capital.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
