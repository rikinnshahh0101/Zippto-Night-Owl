import React, { useState } from 'react';
import { 
  Compass, 
  RotateCcw, 
  CheckCircle2, 
  Building, 
  Clock, 
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
  Layers,
  Scale
} from 'lucide-react';
import { 
  STRATEGIC_DECISION_MATRIX, 
  ScenarioCalculationParams, 
  calculateScenarioImpact 
} from '../data/scenarioData';

export const Scenarios: React.FC = () => {
  // Interactive Simulation Controls (Strictly independent parameters)
  const [params, setParams] = useState<ScenarioCalculationParams>({
    feePolicy: 'fee_restored', // Recommended immediate baseline
    avoidableStoreCostShare: 0.50, // 50% avoidable
    storeDemandRetention: 0.50,    // 50% store demand retained
    avoidableHourCostShare: 0.30,  // 30% hourly cost avoidable
    hourDemandRetention: 0.50,     // 50% hourly demand retained
    storeConsolidation: 'gh_2_stores', // Gurugram & Hyderabad consolidated to 2 stores each
    closeHour03: false
  });

  const [activeTab, setActiveTab] = useState<'simulator' | 'matrix'>('simulator');

  const simulation = calculateScenarioImpact(params);

  const resetSimulator = () => {
    setParams({
      feePolicy: 'fee_restored',
      avoidableStoreCostShare: 0.50,
      storeDemandRetention: 0.50,
      avoidableHourCostShare: 0.30,
      hourDemandRetention: 0.50,
      storeConsolidation: 'gh_2_stores',
      closeHour03: false
    });
  };

  return (
    <div className="space-y-6 pb-12 font-sans text-stone-900">
      {/* Editorial Header */}
      <div className="bg-white border border-stone-200 p-6 lg:p-7 rounded-sm shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
              <span>06 · Strategic Scenario Modeling & Decision Matrix</span>
              <span className="text-stone-300">|</span>
              <span>Executive Synthesis</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-serif font-bold text-[#091122] tracking-tight mt-2">
              Decision Support: Redesigning the Midnight-to-4 AM Operating Model
            </h1>
            <p className="text-xs lg:text-sm text-stone-600 mt-2.5 leading-relaxed">
              Evaluating the 7 formal strategic interventions. While restoring the standard ₹25 delivery fee is immediately actionable and reversible (+₹263k gain), network restructuring (closing dark stores or shortening operating hours) is <span className="font-semibold text-stone-900">strictly conditional on verifying avoidable cost shares (<span className="font-mono text-stone-800">a</span>) and customer retention (<span className="font-mono text-stone-800">r</span>)</span>.
            </p>
          </div>

          {/* Mode Switch Tabs */}
          <div className="flex items-center gap-1 p-1 bg-stone-100 rounded-sm self-start shrink-0 border border-stone-200">
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors font-mono ${
                activeTab === 'simulator' 
                  ? 'bg-white text-stone-900 shadow-2xs border border-stone-200/60' 
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Interactive Simulator
            </button>
            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm transition-colors font-mono ${
                activeTab === 'matrix' 
                  ? 'bg-white text-stone-900 shadow-2xs border border-stone-200/60' 
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Strategic Decision Matrix
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'simulator' ? (
        /* INTERACTIVE SIMULATOR VIEW */
        <div className="space-y-6">
          {/* Executive Simulation Ledger Result */}
          <div className="bg-[#091122] text-white p-6 lg:p-7 rounded-sm border border-stone-800 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-stone-800">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-semibold block">
                  MODELLED 8-WEEK SIMULATION OUTCOME
                </span>
                <div className="flex items-baseline gap-3 mt-1.5">
                  <span className={`text-3xl lg:text-4xl font-serif font-bold font-mono ${
                    simulation.netNightOperatingResult >= 0 ? 'text-[#4ade80]' : 'text-rose-400'
                  }`}>
                    {simulation.netNightOperatingResult >= 0 ? '+' : ''}₹{simulation.netNightOperatingResult.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </span>
                  <span className="text-xs text-stone-300 font-mono">
                    8-Week Night Operating Result
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1 font-mono">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-sm border ${
                  simulation.deltaVsStatusQuo >= 0 
                    ? 'bg-emerald-950/80 text-[#4ade80] border-emerald-800' 
                    : 'bg-rose-950/80 text-rose-400 border-rose-800'
                }`}>
                  {simulation.deltaVsStatusQuo >= 0 ? '+' : ''}₹{simulation.deltaVsStatusQuo.toLocaleString('en-IN', { maximumFractionDigits: 0 })} vs Status Quo (-₹631k)
                </span>
                <span className="text-[11px] text-stone-400 mt-1">
                  Unit CM: <span className="text-stone-200 font-semibold">₹{simulation.contributionPerDeliveredOrder.toFixed(2)} / order</span>
                </span>
              </div>
            </div>

            {/* Key Simulated Output Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 text-xs font-mono">
              <div className="p-3 bg-stone-900 rounded-sm border border-stone-800">
                <span className="text-stone-400 text-[10px] uppercase block">Delivered Orders</span>
                <span className="text-lg font-bold text-white mt-0.5 block">{simulation.nightOrdersDelivered.toLocaleString()}</span>
              </div>
              <div className="p-3 bg-stone-900 rounded-sm border border-stone-800">
                <span className="text-stone-400 text-[10px] uppercase block">Gross GMV</span>
                <span className="text-lg font-bold text-white mt-0.5 block">₹{simulation.grossNightGmv.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="p-3 bg-stone-900 rounded-sm border border-stone-800">
                <span className="text-stone-400 text-[10px] uppercase block">Pre-Store CM</span>
                <span className="text-lg font-bold text-[#4ade80] mt-0.5 block">₹{simulation.contributionBeforeStoreCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="p-3 bg-stone-900 rounded-sm border border-stone-800">
                <span className="text-stone-400 text-[10px] uppercase block">Store Overhead</span>
                <span className="text-lg font-bold text-stone-300 mt-0.5 block">₹{simulation.totalNightStoreCost.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          </div>

          {/* Interactive Parameters: 3 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Fee Policy & Store Consolidation */}
            <div className="bg-white border border-stone-200 rounded-sm p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                <span className="text-xs font-bold font-mono uppercase text-stone-600">
                  1. Delivery Fee Policy
                </span>
                <button
                  onClick={resetSimulator}
                  className="text-[11px] text-stone-600 hover:text-stone-900 flex items-center gap-1 font-mono font-medium"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <label className="flex items-start gap-2.5 p-3 rounded-sm border border-stone-200 cursor-pointer hover:bg-stone-50 transition-colors">
                  <input
                    type="radio"
                    name="feePolicy"
                    checked={params.feePolicy === 'fee_restored'}
                    onChange={() => setParams(p => ({ ...p, feePolicy: 'fee_restored' }))}
                    className="mt-0.5 text-stone-900 focus:ring-stone-900"
                  />
                  <div>
                    <span className="font-semibold text-stone-900 block">Restore ₹25 Fee (Recommended)</span>
                    <span className="text-[11px] text-stone-500">Recovers ₹263k lost subsidies; volume adjusts ~13% on subsidised arm.</span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-3 rounded-sm border border-stone-200 cursor-pointer hover:bg-stone-50 transition-colors">
                  <input
                    type="radio"
                    name="feePolicy"
                    checked={params.feePolicy === 'status_quo'}
                    onChange={() => setParams(p => ({ ...p, feePolicy: 'status_quo' }))}
                    className="mt-0.5 text-stone-900 focus:ring-stone-900"
                  />
                  <div>
                    <span className="font-semibold text-stone-900 block">Status Quo (50% Subsidized)</span>
                    <span className="text-[11px] text-stone-500">Current trial configuration: -₹631.5k 8-week operating loss.</span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-3 rounded-sm border border-stone-200 cursor-pointer hover:bg-stone-50 transition-colors">
                  <input
                    type="radio"
                    name="feePolicy"
                    checked={params.feePolicy === 'targeted_segment'}
                    onChange={() => setParams(p => ({ ...p, feePolicy: 'targeted_segment' }))}
                    className="mt-0.5 text-stone-900 focus:ring-stone-900"
                  />
                  <div>
                    <span className="font-semibold text-stone-900 block">Targeted Late-Evening Waiver</span>
                    <span className="text-[11px] text-stone-500">Restricted to 5,978 users with 2+ pre-launch orders from 21:00.</span>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 p-3 rounded-sm border border-stone-200 cursor-pointer hover:bg-stone-50 transition-colors">
                  <input
                    type="radio"
                    name="feePolicy"
                    checked={params.feePolicy === 'free_all'}
                    onChange={() => setParams(p => ({ ...p, feePolicy: 'free_all' }))}
                    className="mt-0.5 text-stone-900 focus:ring-stone-900"
                  />
                  <div>
                    <span className="font-semibold text-stone-900 block">Blanket Free Delivery for All</span>
                    <span className="text-[11px] text-stone-500">Deepens 8-week deficit to -₹892k; heavily subsidizes inframarginal volume.</span>
                  </div>
                </label>
              </div>

              {/* Network Consolidation Dropdown */}
              <div className="pt-3 border-t border-stone-100 space-y-2">
                <span className="text-xs font-bold font-mono uppercase text-stone-600 block">
                  Store Network Consolidation
                </span>
                <select
                  value={params.storeConsolidation}
                  onChange={(e) => setParams(p => ({ ...p, storeConsolidation: e.target.value as any }))}
                  className="w-full text-xs p-2.5 border border-stone-200 rounded-sm font-medium bg-stone-50 font-sans"
                >
                  <option value="none">All 16 Dark Stores Open (4 per city)</option>
                  <option value="gh_2_stores">Consolidate Gurugram & Hyderabad (3/3/2/2 = 12 Stores)</option>
                </select>

                <label className="flex items-center gap-2 pt-2 cursor-pointer text-xs font-medium text-stone-800">
                  <input
                    type="checkbox"
                    checked={params.closeHour03}
                    onChange={(e) => setParams(p => ({ ...p, closeHour03: e.target.checked }))}
                    className="rounded-sm text-stone-900 focus:ring-stone-900"
                  />
                  <span>Close Hour 03:00–04:00 (Shorten Operating Schedule)</span>
                </label>
              </div>
            </div>

            {/* Column 2: Store Cost & Demand Retention (INDEPENDENT) */}
            <div className="bg-white border border-stone-200 rounded-sm p-5 shadow-xs space-y-5">
              <div className="pb-2 border-b border-stone-200 flex items-center justify-between">
                <span className="text-xs font-bold font-mono uppercase text-stone-600 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-stone-400" />
                  Store Network Parameters
                </span>
                <span className="text-[10px] font-mono text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded-sm">
                  Independent Sliders
                </span>
              </div>

              {/* Avoidable Store Cost Share */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <label htmlFor="store-cost-share-slider" className="font-semibold text-stone-800 font-mono">
                    Avoidable Store Cost Share (a_store)
                  </label>
                  <span className="font-mono font-bold text-stone-900">
                    {(params.avoidableStoreCostShare * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 mb-2">
                  Fraction of ₹2,300/night store cost eliminated when dark stores cease night shifts.
                </p>
                <input
                  id="store-cost-share-slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={params.avoidableStoreCostShare}
                  onChange={(e) => setParams(p => ({ ...p, avoidableStoreCostShare: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#091122]"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-1">
                  <span>0% (Sunk fixed lease)</span>
                  <span>50%</span>
                  <span>100% (Fully avoidable)</span>
                </div>
              </div>

              {/* Store Demand Retention */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <label htmlFor="store-demand-retention-slider" className="font-semibold text-stone-800 font-mono">
                    Store Demand Retention (r_store)
                  </label>
                  <span className="font-mono font-bold text-stone-900">
                    {(params.storeDemandRetention * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 mb-2">
                  Fraction of displaced orders from closed stores that migrate to adjacent open dark stores.
                </p>
                <input
                  id="store-demand-retention-slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={params.storeDemandRetention}
                  onChange={(e) => setParams(p => ({ ...p, storeDemandRetention: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#091122]"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-1">
                  <span>0% (All demand lost)</span>
                  <span>50%</span>
                  <span>100% (Full migration)</span>
                </div>
              </div>

              <div className="p-3 bg-stone-50 rounded-sm text-[11px] text-stone-700 border border-stone-200 space-y-1 font-mono">
                <span className="font-bold text-stone-900 block font-sans">Gurugram & Hyderabad Consolidation Thresholds:</span>
                <div>Beats fee-only if a &ge; 0.58 (if r = 0)</div>
                <div>Beats fee-only if a &ge; 0.29 (if r = 0.50)</div>
                <div>Beats fee-only if a &ge; 0.00 (if r = 1.00)</div>
              </div>
            </div>

            {/* Column 3: Hourly Cost & Demand Retention (INDEPENDENT) */}
            <div className="bg-white border border-stone-200 rounded-sm p-5 shadow-xs space-y-5">
              <div className="pb-2 border-b border-stone-200 flex items-center justify-between">
                <span className="text-xs font-bold font-mono uppercase text-stone-600 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  Hourly Schedule Parameters
                </span>
                <span className="text-[10px] font-mono text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded-sm">
                  Independent Sliders
                </span>
              </div>

              {/* Avoidable Hour Cost Share */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <label htmlFor="hourly-cost-share-slider" className="font-semibold text-stone-800 font-mono">
                    Avoidable Hourly Cost Share (a_hour)
                  </label>
                  <span className="font-mono font-bold text-stone-900">
                    {(params.avoidableHourCostShare * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 mb-2">
                  Fraction of ₹515,200 allocated 03:00 store overhead saved if operating schedule ends at 03:00.
                </p>
                <input
                  id="hourly-cost-share-slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={params.avoidableHourCostShare}
                  onChange={(e) => setParams(p => ({ ...p, avoidableHourCostShare: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#091122]"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-1">
                  <span>0% (Sunk fixed overhead)</span>
                  <span>Break-even: 34% (if r=0)</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Hour Demand Retention */}
              <div>
                <div className="flex justify-between items-center mb-1 text-xs">
                  <label htmlFor="hour-demand-retention-slider" className="font-semibold text-stone-800 font-mono">
                    Hourly Demand Retention (r_hour)
                  </label>
                  <span className="font-mono font-bold text-stone-900">
                    {(params.hourDemandRetention * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="text-[11px] text-stone-500 mb-2">
                  Fraction of 2,935 orders placed at 03:00 that shift to earlier hours (00:00–02:59).
                </p>
                <input
                  id="hour-demand-retention-slider"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={params.hourDemandRetention}
                  onChange={(e) => setParams(p => ({ ...p, hourDemandRetention: parseFloat(e.target.value) }))}
                  className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-[#091122]"
                />
                <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-1">
                  <span>0% (All demand lost)</span>
                  <span>50%</span>
                  <span>100% (Full migration)</span>
                </div>
              </div>

              <div className="p-3 bg-stone-50 rounded-sm text-[11px] text-stone-700 border border-stone-200 space-y-1 font-mono">
                <span className="font-bold text-stone-900 block font-sans">03:00 Closure Thresholds:</span>
                <div>Beats fee-only if a &ge; 0.34 (if r = 0)</div>
                <div>Beats fee-only if a &ge; 0.18 (if r = 0.50)</div>
                <div>Beats fee-only if a &ge; 0.01 (if r = 1.00)</div>
              </div>
            </div>
          </div>

          {/* Mandatory Governance Notice */}
          <div className="p-4 bg-amber-50/80 border border-amber-200/90 rounded-sm text-stone-800 text-xs space-y-1.5">
            <div className="font-bold flex items-center gap-1.5 text-amber-950 font-mono uppercase tracking-wide">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>Mandatory Scenario Governance Notice (V3.2.1 Audit §1 & §4):</span>
            </div>
            <p className="text-[11px] text-stone-700 leading-relaxed font-sans">
              "Store-retention and hour-retention are separate assumptions. Do not use one slider for both. Scenario grid percentages (60% / 62%) count enumerated parameter combinations, not probabilities of success. Never present scenario outputs as guaranteed savings."
            </p>
          </div>
        </div>
      ) : (
        /* STRATEGIC DECISION MATRIX TABLE VIEW */
        <div className="bg-white border border-stone-200 rounded-sm shadow-xs overflow-hidden">
          <div className="p-5 border-b border-stone-200 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
                Strategic Decision Matrix (Validated Evaluation)
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Full 10-intervention portfolio evaluated by timing, estimated impact, evidence strength, reversibility, and decision rule
              </p>
            </div>
            <span className="text-[11px] font-mono text-stone-500">
              Source: Final_Strategic_Decision_Matrix_eb9aa598.csv
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50 text-[11px] font-mono uppercase text-stone-600">
                  <th className="py-2.5 px-4 font-semibold">Strategic Intervention</th>
                  <th className="py-2.5 px-3 font-semibold">Timing</th>
                  <th className="py-2.5 px-3 font-semibold text-right">8-Wk Impact (₹)</th>
                  <th className="py-2.5 px-3 font-semibold">Evidence Strength</th>
                  <th className="py-2.5 px-3 font-semibold">Reversibility</th>
                  <th className="py-2.5 px-3 font-semibold">Pre-Condition / Decision Rule</th>
                  <th className="py-2.5 px-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-sans">
                {STRATEGIC_DECISION_MATRIX.map((item) => {
                  const statusClass = {
                    'Recommended': 'bg-emerald-50 text-[#15803d] border-emerald-200',
                    'Pilot Confirmatory': 'bg-amber-50 text-amber-800 border-amber-200',
                    'Data Gathering First': 'bg-stone-100 text-stone-700 border-stone-300',
                    'Not Recommended': 'bg-red-50 text-rose-800 border-red-200'
                  }[item.status];

                  return (
                    <tr key={item.id} className="hover:bg-stone-50/80 transition-colors">
                      <td className="py-3 px-4 font-semibold text-stone-900 max-w-xs">
                        {item.recommendation}
                      </td>
                      <td className="py-3 px-3 font-mono text-stone-700 whitespace-nowrap">
                        {item.timing}
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-stone-900 font-bold text-right whitespace-nowrap">
                        {item.estimatedImpact8wkInr}
                      </td>
                      <td className="py-3 px-3 text-stone-600 max-w-xs text-[11px]">
                        {item.evidenceStrength}
                      </td>
                      <td className="py-3 px-3 text-stone-700 whitespace-nowrap text-[11px]">
                        {item.reversibility}
                      </td>
                      <td className="py-3 px-3 text-stone-600 text-[11px] max-w-sm">
                        {item.decisionRule}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-sm border font-semibold ${statusClass}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
