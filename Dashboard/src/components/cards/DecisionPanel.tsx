import React from 'react';
import { ArrowRight, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';

export const DecisionPanel: React.FC = () => {
  const { setCurrentPage } = useFilters();

  return (
    <div className="bg-slate-900 text-white rounded-lg p-5 lg:p-6 border border-slate-800 shadow-xs">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono tracking-wider uppercase text-amber-400 font-semibold">
              EXECUTIVE VERDICT & STRATEGIC RECOMMENDATION
            </span>
            <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
              BOARD & CFO BRIEFING
            </span>
          </div>
          <h2 className="text-xl lg:text-2xl font-bold tracking-tight text-white mt-1">
            "Controlled redesign rather than unconditional expansion or immediate shutdown."
          </h2>
        </div>

        <button
          onClick={() => setCurrentPage('scenarios')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
        >
          <span>Open Strategy Simulator</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Core Actions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mt-4 text-xs">
        <div className="p-3 bg-slate-950/60 rounded border border-slate-800">
          <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
            <span className="font-mono text-xs">01.</span>
            <span>Stage Fee Withdrawal</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            End blanket free delivery. Reinstating ₹25 fee swings night-only contribution by <span className="text-emerald-400 font-mono font-medium">+₹263k</span> across subsidised pool.
          </p>
        </div>

        <div className="p-3 bg-slate-950/60 rounded border border-slate-800">
          <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
            <span className="font-mono text-xs">02.</span>
            <span>10% Safety Holdback</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Maintain 10% holdback for 4 weeks with a <span className="text-slate-200 font-mono">₹6.2/user</span> daytime contribution harm threshold to catch adverse backlash.
          </p>
        </div>

        <div className="p-3 bg-slate-950/60 rounded border border-slate-800">
          <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
            <span className="font-mono text-xs">03.</span>
            <span>Audit Avoidable Costs</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Obtain verified store-level lease & rider contract data. Do not execute closures until avoidable share <span className="text-slate-200 font-mono">a</span> is established.
          </p>
        </div>

        <div className="p-3 bg-slate-950/60 rounded border border-slate-800">
          <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
            <span className="font-mono text-xs">04.</span>
            <span>Test Targeted Promos</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Run prospective confirmatory trial on 21:00 late-evening cohort (5,978 users). Current lift is unconfirmed exploratory evidence (<span className="text-slate-200 font-mono">p=0.106</span>).
          </p>
        </div>

        <div className="p-3 bg-slate-950/60 rounded border border-slate-800">
          <div className="flex items-center gap-1.5 text-amber-400 font-semibold mb-1">
            <span className="font-mono text-xs">05.</span>
            <span>Protect Reversibility</span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Avoid irreversible network shutdown. Bengaluru (-₹1.77) and Mumbai (-₹9.41) are near break-even; density consolidation can achieve solvency.
          </p>
        </div>
      </div>
    </div>
  );
};
