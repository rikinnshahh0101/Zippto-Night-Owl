import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  TrendingDown, 
  Scale, 
  AlertTriangle, 
  CheckCircle2, 
  Info 
} from 'lucide-react';
import { 
  CITIES_DATA, 
  STORE_DEMAND_DISTRIBUTION_FINDINGS, 
  BREAK_EVEN_RECONCILIATION 
} from '../data/cityEconomicsData';
import { useFilters } from '../context/FilterContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell, 
  ReferenceLine,
  Legend 
} from 'recharts';

export const CityEconomics: React.FC = () => {
  const { filters, setCity } = useFilters();
  const selectedCity = filters.city !== 'all' ? filters.city : null;

  // Ranked data worst to best
  const RANKED_CITIES = [...CITIES_DATA].sort((a, b) => a.contributionAfterStorePerOrder - b.contributionAfterStorePerOrder);

  // Chart data comparing Pre-Store vs After-Store CM
  const COMPARISON_CHART_DATA = RANKED_CITIES.map(c => ({
    city: c.city,
    preStoreCm: c.contributionBeforeStorePerOrder,
    netCmAfterStore: c.contributionAfterStorePerOrder,
    ordersPerNight: c.avgNightOrdersPerStoreNight,
    lossTotal: Math.abs(c.nightContributionAfterStore)
  }));

  return (
    <div className="space-y-6 pb-12 font-sans">
      {/* Editorial Header */}
      <section className="bg-white border border-[#e2e0d8] rounded p-6 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="max-w-4xl">
            <div className="flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase text-slate-500 font-medium">
              <span>CITY-LEVEL UNIT ECONOMICS</span>
              <span>·</span>
              <span>FOUR-CITY DARK STORE AUDIT</span>
            </div>
            
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0a1526] tracking-tight mt-1">
              Bengaluru & Mumbai Approach Viability; Hyderabad & Gurugram Face Severe Density Deficits
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Every city operates 4 dark stores for 56 nights (224 store-nights per city @ ₹2,300/night = ₹515,200 store overhead). Because unit margin before store cost is nearly identical across cities (<strong>₹47.68 to ₹49.65/order</strong>), order density per store is the sole operational lever determining city solvency.
            </p>
          </div>

          <div className="bg-[#fbfaf8] border border-[#dcdad3] p-3 rounded text-xs shrink-0 font-mono">
            <span className="text-[10px] text-slate-500 uppercase block">Total Store Overhead</span>
            <span className="text-sm font-bold text-slate-900 block mt-0.5">₹2,060,800.00</span>
            <span className="text-[10px] text-slate-500 block">₹515,200 per city (224 store-nights)</span>
          </div>
        </div>
      </section>

      {/* Central Visual: Ranked Horizontal Comparison of Pre-Store vs Net After-Store Margin */}
      <section className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#f0eee6]">
          <div>
            <h2 className="text-sm font-bold tracking-tight text-[#0a1526]">
              Pre-Store Transaction Contribution vs Fully Allocated Net Margin (₹ / Order)
            </h2>
            <p className="text-xs text-slate-500">
              Ranked from most negative (Hyderabad -₹52.14) to least negative (Bengaluru -₹1.77)
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Official Question Q7
          </span>
        </div>

        <div className="h-64 sm:h-72 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={COMPARISON_CHART_DATA}
              margin={{ top: 10, right: 30, left: 30, bottom: 10 }}
            >
              <CartesianGrid strokeDasharray="2 2" horizontal={false} stroke="#e5e5e0" />
              <XAxis 
                type="number" 
                domain={[-60, 60]} 
                tick={{ fontSize: 10, fill: '#475569' }} 
                tickFormatter={(val) => `₹${val}`}
              />
              <YAxis 
                dataKey="city" 
                type="category" 
                tick={{ fontSize: 11, fill: '#0a1526', fontWeight: 600 }}
              />
              <ReferenceLine x={0} stroke="#475569" strokeWidth={1.5} />
              <Tooltip 
                formatter={(val: any, name: any) => [
                  `₹${Number(val).toFixed(2)} / order`, 
                  name === 'preStoreCm' ? 'Pre-Store Margin' : 'Net After-Store Margin'
                ]}
                contentStyle={{ backgroundColor: '#091122', borderColor: '#1e293b', color: '#fff', fontSize: '11px' }}
              />
              <Legend 
                wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}
                formatter={(val) => val === 'preStoreCm' ? 'Pre-Store Contribution Margin (Healthy)' : 'Net Contribution Margin After Store Cost'}
              />
              <Bar dataKey="preStoreCm" name="preStoreCm" fill="#15803d" radius={[0, 2, 2, 0]} />
              <Bar dataKey="netCmAfterStore" name="netCmAfterStore" fill="#b91c1c" radius={[2, 0, 0, 2]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 text-[11px] text-slate-500 border-t border-[#f0eee6] pt-2 flex flex-wrap items-center justify-between gap-2">
          <span>Notice that Pre-Store Margin is virtually flat (+₹48 to +₹49); density differences drive the entire spread in final margin.</span>
          <span className="font-mono text-slate-700">Bengaluru (-₹1.77) is only ₹17.8k from break-even</span>
        </div>
      </section>

      {/* Break-Even Volume Reconciliation Box */}
      <section className="bg-[#fbfaf8] border border-[#dcdad3] rounded p-5">
        <div className="flex items-center gap-2 pb-2 border-b border-[#e5e3dc] text-[#0a1526] font-bold text-xs uppercase font-mono tracking-wider">
          <Scale className="w-4 h-4 text-slate-600" />
          <span>Break-Even Volume Reconciliation (46.5 vs 47.22 Orders / Store-Night)</span>
        </div>

        <p className="text-xs text-slate-700 mt-2.5 leading-relaxed">
          {BREAK_EVEN_RECONCILIATION.reconciliationSummary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mt-3 text-xs font-mono">
          <div className="p-2.5 bg-white border border-[#e2e0d8] rounded">
            <span className="text-[10px] text-slate-400 block uppercase">Network Pooled</span>
            <span className="font-bold text-slate-900 text-sm">{BREAK_EVEN_RECONCILIATION.networkPooledBreakEvenVolume} orders/night</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">₹2,300 ÷ ₹48.71 avg CM</span>
          </div>
          <div className="p-2.5 bg-white border border-[#e2e0d8] rounded">
            <span className="text-[10px] text-slate-400 block uppercase">Bengaluru</span>
            <span className="font-bold text-emerald-800 text-sm">{BREAK_EVEN_RECONCILIATION.bengaluruBreakEvenVolume} (approx 46.5)</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Actual: 45.0 orders/night</span>
          </div>
          <div className="p-2.5 bg-white border border-[#e2e0d8] rounded">
            <span className="text-[10px] text-slate-400 block uppercase">Mumbai</span>
            <span className="font-bold text-slate-900 text-sm">{BREAK_EVEN_RECONCILIATION.mumbaiBreakEvenVolume} orders/night</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Actual: 40.1 orders/night</span>
          </div>
          <div className="p-2.5 bg-white border border-[#e2e0d8] rounded">
            <span className="text-[10px] text-slate-400 block uppercase">Gurugram</span>
            <span className="font-bold text-slate-900 text-sm">{BREAK_EVEN_RECONCILIATION.gurugramBreakEvenVolume} orders/night</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Actual: 23.4 orders/night</span>
          </div>
          <div className="p-2.5 bg-white border border-[#e2e0d8] rounded">
            <span className="text-[10px] text-slate-400 block uppercase">Hyderabad</span>
            <span className="font-bold text-slate-900 text-sm">{BREAK_EVEN_RECONCILIATION.hyderabadBreakEvenVolume} orders/night</span>
            <span className="text-[10px] text-slate-500 block mt-0.5">Actual: 22.6 orders/night</span>
          </div>
        </div>
      </section>

      {/* Comprehensive Ranked Data Table */}
      <section className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#f0eee6]">
          <div>
            <h2 className="text-sm font-bold tracking-tight text-[#0a1526]">
              Detailed City Economics Comparison
            </h2>
            <p className="text-xs text-slate-500">
              Post-launch 56-night metrics across all 4 operational dark store hubs
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-500">
            Source: Official Q2, Q6, Q7
          </span>
        </div>

        <div className="overflow-x-auto mt-3">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-[#e2e0d8] bg-[#fbfaf8] text-[10px] font-mono uppercase text-slate-500">
                <th className="py-2.5 px-3">City</th>
                <th className="py-2.5 px-3 text-right">Delivered Night Orders</th>
                <th className="py-2.5 px-3 text-right">Total Net GMV (Q2)</th>
                <th className="py-2.5 px-3 text-right">Pre-Store CM</th>
                <th className="py-2.5 px-3 text-right">Pre-Store CM / Ord</th>
                <th className="py-2.5 px-3 text-right">Night Store Cost</th>
                <th className="py-2.5 px-3 text-right">8-Wk Net Loss</th>
                <th className="py-2.5 px-3 text-right">Net CM / Ord (Q7)</th>
                <th className="py-2.5 px-3 text-right">Store Density</th>
                <th className="py-2.5 px-3 text-right">Gap to Break-Even</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0eee6]">
              {RANKED_CITIES.map((city) => {
                const gap = city.avgNightOrdersPerStoreNight - 47.22;
                return (
                  <tr 
                    key={city.city} 
                    onClick={() => setCity(filters.city === city.city ? 'all' : (city.city as any))}
                    className={`hover:bg-[#fbfaf8] transition-colors cursor-pointer ${
                      selectedCity === city.city ? 'bg-amber-50/50' : ''
                    }`}
                  >
                    <td className="py-3 px-3 font-semibold text-slate-900 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{city.city}</span>
                      {selectedCity === city.city && <span className="text-[9px] font-mono bg-amber-100 text-amber-900 px-1 rounded">Focused</span>}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-800">
                      {city.nightOrders.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                      ₹{city.totalNetGmv.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-emerald-800 font-medium">
                      +₹{city.nightContributionBeforeStore.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-emerald-800 font-medium">
                      +₹{city.contributionBeforeStorePerOrder.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-rose-800">
                      -₹{city.nightStoreCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums font-bold text-rose-800">
                      ₹{city.nightContributionAfterStore.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className={`py-3 px-3 text-right font-mono tabular-nums font-bold ${
                      city.contributionAfterStorePerOrder < -20 ? 'text-rose-800' : 'text-amber-800'
                    }`}>
                      ₹{city.contributionAfterStorePerOrder.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-700">
                      {city.avgNightOrdersPerStoreNight.toFixed(1)} / night
                    </td>
                    <td className="py-3 px-3 text-right font-mono tabular-nums font-medium text-rose-800">
                      {gap.toFixed(1)} orders/night
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Methodological Caveat: Store Demand & Catchment Governance */}
      <section className="bg-white border border-[#e2e0d8] rounded p-5 shadow-2xs">
        <div className="flex items-center gap-2 pb-2 border-b border-[#f0eee6] text-slate-900 font-bold text-xs uppercase font-mono tracking-wider">
          <AlertTriangle className="w-4 h-4 text-amber-700" />
          <span>Store Demand Distribution & Catchment Governance (V3.2.1 Audit §2)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-3 text-xs font-mono bg-[#fbfaf8] border border-[#e5e3dc] p-3 rounded">
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Ratio Max / Min Store:</span>
            <span className="font-semibold text-slate-800">{STORE_DEMAND_DISTRIBUTION_FINDINGS.ratioLargestToSmallestStore}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Relative Dispersion (CV):</span>
            <span className="font-semibold text-slate-800">{STORE_DEMAND_DISTRIBUTION_FINDINGS.relativeDispersionCV}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Chi-Square p vs Equal:</span>
            <span className="font-semibold text-slate-800">{STORE_DEMAND_DISTRIBUTION_FINDINGS.chiSquarePValueAgainstEqualSplit}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block uppercase">Same-Store Repeat:</span>
            <span className="font-semibold text-slate-800">{STORE_DEMAND_DISTRIBUTION_FINDINGS.consecutiveOrdersSameStoreShare}</span>
          </div>
        </div>

        <p className="text-xs text-slate-600 mt-3 leading-relaxed">
          <strong className="text-slate-900 font-semibold">Mandatory Analytical Distinction: </strong>
          "{STORE_DEMAND_DISTRIBUTION_FINDINGS.mandatoryCaveat}"
          Customers' consecutive orders choose the same store 14.8% of the time against 14.3% under uniform random choice, indicating that stores have no observable geographical monopoly in the data. Store coordinates, dark-store fulfillment radii, and capacity limits must be empirically audited before implementing store consolidation pilots.
        </p>
      </section>
    </div>
  );
};
