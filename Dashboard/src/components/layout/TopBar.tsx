import React from 'react';
import { Menu, RotateCcw, Download, CheckCircle2 } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import { CityFilter, DaypartFilter, PageId } from '../../types/filters';

interface TopBarProps {
  onOpenMobileSidebar: () => void;
}

const PAGE_METADATA: Record<PageId, { index: string; title: string; subtitle: string }> = {
  overview: {
    index: "01",
    title: "Executive Overview",
    subtitle: "Central decision briefing on midnight–4 AM unit economics, financial bridge, and strategic verdict"
  },
  'city-economics': {
    index: "02",
    title: "City Economics & Store Density",
    subtitle: "Four-city performance ranking, store-night fixed cost drag, and break-even density analysis"
  },
  hourly: {
    index: "03",
    title: "Hourly Night Performance",
    subtitle: "00:00–04:00 IST demand progression, fully allocated store costs, and hour avoidability analysis"
  },
  experiment: {
    index: "04",
    title: "Experiment Analysis: Free Delivery vs Control",
    subtitle: "RCT evaluation of fee waiver across 42,000 randomized users: lift, contribution impact, and inframarginal leakage"
  },
  'customer-insights': {
    index: "05",
    title: "Customer Repeat Rates & Late-Evening Cohort",
    subtitle: "85.72% trial repeat behavior, observational daytime spillover, and exploratory 21:00 segment audit"
  },
  scenarios: {
    index: "06",
    title: "Strategic Scenarios & Decision Simulator",
    subtitle: "Sensitivity modeling for fee restoration, store consolidation, and schedule changes"
  },
  methodology: {
    index: "07",
    title: "Methodology, Data Cleaning & Provenance",
    subtitle: "Audit funnel, authoritative metric dictionary, SQL formulas, and 7 core analytical caveats"
  }
};

export const TopBar: React.FC<TopBarProps> = ({ onOpenMobileSidebar }) => {
  const { filters, setCity, setDaypart, setTimeWindow, resetFilters, activeFilterCount, currentPage } = useFilters();
  const pageInfo = PAGE_METADATA[currentPage] || PAGE_METADATA.overview;

  const handleExportCsv = () => {
    const link = document.createElement('a');
    link.href = '/assets/aistudio/Official_12_Answers.csv';
    link.download = 'Zippto_Night_Owl_Official_12_Answers.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#fbfaf8]/95 backdrop-blur-xs border-b border-[#e5e3dc] px-4 lg:px-8 py-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        {/* Title area */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileSidebar}
            className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 rounded hover:bg-slate-200"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-medium text-slate-400">
                SECTION {pageInfo.index}
              </span>
              <span className="text-slate-300">/</span>
              <h1 className="text-base lg:text-lg font-bold tracking-tight text-[#0a1526]">
                {pageInfo.title}
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono font-medium text-emerald-800 bg-emerald-50/80 border border-emerald-300 px-1.5 py-0.2 rounded">
                <CheckCircle2 className="w-2.5 h-2.5 text-emerald-700" />
                Validated
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 max-w-2xl truncate">
              {pageInfo.subtitle}
            </p>
          </div>
        </div>

        {/* Global Controls & Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* City filter */}
          <div className="flex items-center gap-1.5 bg-white border border-[#dcdad3] rounded px-2.5 py-1 shadow-2xs">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">City:</span>
            <select
              value={filters.city}
              onChange={(e) => setCity(e.target.value as CityFilter)}
              className="bg-transparent text-slate-800 font-medium focus:outline-hidden cursor-pointer text-xs"
            >
              <option value="all">All 4 Cities</option>
              <option value="Bengaluru">Bengaluru (-₹1.77)</option>
              <option value="Mumbai">Mumbai (-₹9.41)</option>
              <option value="Gurugram">Gurugram (-₹50.65)</option>
              <option value="Hyderabad">Hyderabad (-₹52.14)</option>
            </select>
          </div>

          {/* Daypart filter */}
          <div className="flex items-center gap-1.5 bg-white border border-[#dcdad3] rounded px-2.5 py-1 shadow-2xs">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">Daypart:</span>
            <select
              value={filters.daypart}
              onChange={(e) => setDaypart(e.target.value as DaypartFilter)}
              className="bg-transparent text-slate-800 font-medium focus:outline-hidden cursor-pointer text-xs"
            >
              <option value="all">All Dayparts</option>
              <option value="night">Night Only (00:00–04:00)</option>
              <option value="day">Day Only (04:00–24:00)</option>
            </select>
          </div>

          {/* Time Window filter */}
          <div className="flex items-center gap-1.5 bg-white border border-[#dcdad3] rounded px-2.5 py-1 shadow-2xs">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">Horizon:</span>
            <select
              value={filters.timeWindow}
              onChange={(e) => setTimeWindow(e.target.value as any)}
              className="bg-transparent text-slate-800 font-medium focus:outline-hidden cursor-pointer text-xs"
            >
              <option value="post_launch_8_weeks">Post-Launch 8W (56 Nights)</option>
              <option value="all_16_weeks">Full 16 Weeks (Aug–Nov)</option>
            </select>
          </div>

          {/* Reset Filters button if modified */}
          {activeFilterCount > 0 && (
            <button
              onClick={resetFilters}
              title="Reset all filters to default"
              className="flex items-center gap-1 text-[11px] text-amber-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 px-2 py-1 rounded font-medium transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset ({activeFilterCount})
            </button>
          )}

          {/* Download Official CSV button */}
          <button
            onClick={handleExportCsv}
            className="flex items-center gap-1.5 bg-[#091122] hover:bg-[#142346] text-white font-medium px-3 py-1 rounded text-xs transition-colors shrink-0 shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export V1.1 CSV</span>
            <span className="sm:hidden">CSV</span>
          </button>
        </div>
      </div>
    </header>
  );
};
