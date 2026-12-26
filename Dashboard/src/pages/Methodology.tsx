import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Download, 
  AlertTriangle, 
  Database, 
  Layers, 
  Filter, 
  Search,
  Scale,
  ShieldCheck,
  Check
} from 'lucide-react';
import { 
  CLEANING_FUNNEL, 
  DATA_DICTIONARY, 
  METHODOLOGICAL_LIMITATIONS 
} from '../data/methodologyData';

export const Methodology: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [natureFilter, setNatureFilter] = useState<'all' | 'Observed' | 'Derived' | 'Scenario Modelled'>('all');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const filteredDictionary = DATA_DICTIONARY.filter(item => {
    const matchesSearch = 
      item.metric.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sourceFile.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.formula.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNature = natureFilter === 'all' || item.nature === natureFilter;
    return matchesSearch && matchesNature;
  });

  const handleDownloadDictionaryCsv = () => {
    const headers = ["Metric", "Source File", "Source Columns", "Formula", "Denominator", "Nature", "Official Ref", "Notes"];
    const rows = DATA_DICTIONARY.map(d => [
      `"${d.metric}"`,
      `"${d.sourceFile}"`,
      `"${d.sourceColumns}"`,
      `"${d.formula}"`,
      `"${d.denominator}"`,
      `"${d.nature}"`,
      `"${d.officialQuestionRef || ''}"`,
      `"${d.notes}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Zippto_Night_Owl_Data_Dictionary.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 pb-12 font-sans text-stone-900">
      {/* Editorial Header */}
      <div className="bg-white border border-stone-200 p-6 lg:p-7 rounded-sm shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-stone-500 font-semibold">
              <span>07 · Data Governance, Audit Funnel & Metric Provenance</span>
              <span className="text-stone-300">|</span>
              <span>114 Passing Validation Assertions</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-serif font-bold text-[#091122] tracking-tight mt-2">
              Methodology, Data Integrity & Analytical Provenance
            </h1>
            <p className="text-xs lg:text-sm text-stone-600 mt-2.5 leading-relaxed">
              Every displayed metric adheres strictly to the official 12-question answer sheet V1.1 and V3.2.1 validated analytical package. Zero synthetic placeholder numbers, zero fabricated denominators, and zero arbitrary accounting alterations.
            </p>
          </div>

          <button
            onClick={handleDownloadDictionaryCsv}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#091122] hover:bg-stone-800 text-white rounded-sm text-xs font-mono font-semibold transition-colors self-start shrink-0 shadow-xs"
          >
            {downloadSuccess ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">CSV Exported</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5 text-stone-300" />
                <span>Export Data Dictionary CSV</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 6-Step Cleaning Funnel Ledger */}
      <div className="bg-white border border-stone-200 rounded-sm shadow-xs overflow-hidden">
        <div className="p-5 border-b border-stone-200 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
              Raw-to-Clean Row Reconciliation Ledger (orders.csv)
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Deterministic 6-step de-duplication, test exclusion, and IST time conversion (asserted exact reconciliation)
            </p>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-emerald-50 text-[#15803d] border border-emerald-200 font-semibold self-start sm:self-auto">
            Reconciles Exactly to 340,249 Rows
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-[11px] font-mono uppercase text-stone-600">
                <th className="py-2.5 px-4 font-semibold">Pipeline Step</th>
                <th className="py-2.5 px-4 font-semibold text-right">Row Count</th>
                <th className="py-2.5 px-4 font-semibold">Data Engineering & Business Logic</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-sans">
              {CLEANING_FUNNEL.map((step, idx) => (
                <tr key={idx} className="hover:bg-stone-50/80 transition-colors">
                  <td className="py-3 px-4 font-semibold text-stone-900 font-mono">
                    {step.step}
                  </td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-stone-900">
                    {step.rows.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-stone-600 text-xs">
                    {step.explanation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Data Quality Rules */}
        <div className="p-5 bg-stone-50/70 border-t border-stone-200 text-xs text-stone-700 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-stone-900 font-mono uppercase text-xs tracking-wide">
            <CheckCircle2 className="w-4 h-4 text-[#15803d]" />
            <span>Key Data Quality Rules (V1.1 Log):</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 font-sans">
            <p className="text-[11px] leading-relaxed">
              <strong className="text-stone-900 font-mono">UTC Timestamp Conversion: </strong>
              102,224 raw rows had timestamps ending in 'Z' (legacy POS system). All were converted (+05:30) to Indian Standard Time (IST). Failing to convert would misclassify 15,484 delivered orders between day and night, and 171 across the launch boundary.
            </p>
            <p className="text-[11px] leading-relaxed">
              <strong className="text-stone-900 font-mono">Duplicate Segregation: </strong>
              3,579 duplicate order rows (Q10) were removed from order records. 123 duplicate refund rows were removed separately and are never blended with order duplicates.
            </p>
          </div>
        </div>
      </div>

      {/* Complete Data Dictionary with Live Filtering */}
      <div className="bg-white border border-stone-200 rounded-sm shadow-xs overflow-hidden">
        <div className="p-5 border-b border-stone-200 bg-stone-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-stone-600 font-bold">
              Authoritative Data Dictionary & Provenance Mapping
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Source file, columns, formula, denominator, and measurement nature for every metric
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <div className="flex items-center gap-1.5 bg-white border border-stone-200 rounded-sm px-2.5 py-1">
              <Search className="w-3.5 h-3.5 text-stone-400" />
              <input
                type="text"
                placeholder="Search metrics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent focus:outline-hidden text-xs text-stone-800 w-36 sm:w-48 font-mono"
              />
            </div>

            <select
              value={natureFilter}
              onChange={(e) => setNatureFilter(e.target.value as any)}
              className="bg-white border border-stone-200 rounded-sm px-2.5 py-1 text-xs text-stone-700 font-mono font-medium"
            >
              <option value="all">All Natures</option>
              <option value="Observed">Observed Only</option>
              <option value="Derived">Derived Only</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50 text-[11px] font-mono uppercase text-stone-600">
                <th className="py-2.5 px-4 font-semibold">Metric Name</th>
                <th className="py-2.5 px-3 font-semibold">Ref</th>
                <th className="py-2.5 px-3 font-semibold">Source File & Columns</th>
                <th className="py-2.5 px-3 font-semibold">Formula</th>
                <th className="py-2.5 px-3 font-semibold">Denominator</th>
                <th className="py-2.5 px-4 font-semibold text-right">Nature</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 font-sans">
              {filteredDictionary.map((entry, idx) => (
                <tr key={idx} className="hover:bg-stone-50/80 transition-colors">
                  <td className="py-3 px-4 font-semibold text-stone-900 font-mono">
                    {entry.metric}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-stone-500 whitespace-nowrap">
                    {entry.officialQuestionRef ? (
                      <span className="bg-stone-100 px-1.5 py-0.5 rounded-sm border border-stone-200 text-stone-700 font-medium">
                        {entry.officialQuestionRef}
                      </span>
                    ) : '—'}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-stone-700">
                    <span className="font-semibold block">{entry.sourceFile}</span>
                    <span className="text-stone-500 text-[10px]">{entry.sourceColumns}</span>
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-stone-800 max-w-xs">
                    {entry.formula}
                  </td>
                  <td className="py-3 px-3 text-stone-600 text-[11px] max-w-xs">
                    {entry.denominator}
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-sm border ${
                      entry.nature === 'Observed' ? 'bg-stone-100 text-stone-700 border-stone-300' :
                      entry.nature === 'Derived' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                      'bg-purple-50 text-purple-800 border-purple-200'
                    }`}>
                      {entry.nature}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7 Core Analytical Limitations & Causal Boundaries */}
      <div className="bg-[#091122] text-white p-6 lg:p-7 rounded-sm border border-stone-800 shadow-md">
        <div className="flex items-center gap-2 pb-4 border-b border-stone-800">
          <AlertTriangle className="w-4 h-4 text-amber-400" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold">
            Seven Core Analytical Limitations & Causal Boundaries (Final Reporting Audit, Section 4)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 text-xs leading-relaxed font-sans">
          {METHODOLOGICAL_LIMITATIONS.map((lim, idx) => (
            <div key={idx} className="p-4 bg-stone-900 rounded-sm border border-stone-800">
              <span className="font-bold text-white block text-xs mb-1 font-mono">
                {lim.title}
              </span>
              <p className="text-stone-300 text-[11px] leading-relaxed">
                {lim.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-stone-800 text-[11px] text-stone-400 font-mono">
          Audit Commitment: Analytical rigor, documented uncertainty, and non-negotiable data integrity take priority over simplified narratives.
        </div>
      </div>
    </div>
  );
};
