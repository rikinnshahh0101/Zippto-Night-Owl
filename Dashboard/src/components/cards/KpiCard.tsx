import React, { useState } from 'react';
import { Info, HelpCircle } from 'lucide-react';

interface KpiCardProps {
  label: string;
  value: string;
  unit?: string;
  subtext?: string;
  trend?: 'positive' | 'negative' | 'neutral' | 'warning';
  trendLabel?: string;
  officialRef?: string;
  sourceDoc?: string;
  formula?: string;
  numerator?: string;
  denominator?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  unit,
  subtext,
  trend = 'neutral',
  trendLabel,
  officialRef,
  sourceDoc,
  formula,
  numerator,
  denominator
}) => {
  const [showDetail, setShowDetail] = useState(false);

  // Restrained professional color palette
  const trendClasses = {
    positive: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    negative: 'text-rose-700 bg-rose-50 border-rose-200',
    warning: 'text-amber-800 bg-amber-50 border-amber-200',
    neutral: 'text-slate-600 bg-slate-100 border-slate-200'
  }[trend];

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4 transition-shadow hover:shadow-xs flex flex-col justify-between relative group">
      <div>
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            {label}
          </span>
          <div className="flex items-center gap-1">
            {officialRef && (
              <span className="text-[10px] font-mono font-medium text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                {officialRef}
              </span>
            )}
            {(formula || numerator) && (
              <button
                type="button"
                onClick={() => setShowDetail(!showDetail)}
                className="text-slate-400 hover:text-slate-700 p-0.5 rounded transition-colors"
                title="View metric formula and source"
                aria-label="View metric formula and source"
              >
                <HelpCircle className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Value row */}
        <div className="mt-2.5 flex items-baseline gap-1.5">
          <span className="text-2xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
            {value}
          </span>
          {unit && (
            <span className="text-xs text-slate-500 font-medium">
              {unit}
            </span>
          )}
        </div>

        {/* Subtext or Trend */}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          {trendLabel && (
            <span className={`text-[11px] font-medium px-1.5 py-0.5 rounded border ${trendClasses}`}>
              {trendLabel}
            </span>
          )}
          {subtext && (
            <span className="text-slate-500 text-[11px] leading-tight">
              {subtext}
            </span>
          )}
        </div>
      </div>

      {/* Expandable detail card */}
      {showDetail && (formula || numerator) && (
        <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-600 space-y-1.5 bg-slate-50 -mx-4 -mb-4 p-3 rounded-b-lg">
          {formula && (
            <div>
              <span className="font-semibold text-slate-700">Formula: </span>
              <span className="font-mono text-slate-800 text-[10px]">{formula}</span>
            </div>
          )}
          {numerator && (
            <div>
              <span className="font-semibold text-slate-700">Numerator: </span>
              <span className="text-slate-600">{numerator}</span>
            </div>
          )}
          {denominator && (
            <div>
              <span className="font-semibold text-slate-700">Denominator: </span>
              <span className="text-slate-600">{denominator}</span>
            </div>
          )}
          {sourceDoc && (
            <div className="text-[10px] text-slate-500 font-mono pt-1 border-t border-slate-200/60">
              Source: {sourceDoc}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
