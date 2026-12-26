import React from 'react';
import { 
  BarChart3, 
  Building2, 
  Clock, 
  FlaskConical, 
  Users, 
  Compass, 
  FileText, 
  ShieldCheck, 
  X,
  Layers
} from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import { PageId } from '../../types/filters';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

interface NavItem {
  id: PageId;
  index: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', index: '01', label: 'Executive Overview', icon: BarChart3 },
  { id: 'city-economics', index: '02', label: 'City Economics', icon: Building2 },
  { id: 'hourly', index: '03', label: 'Hourly Performance', icon: Clock },
  { id: 'experiment', index: '04', label: 'Experiment Analysis', icon: FlaskConical },
  { id: 'customer-insights', index: '05', label: 'Customer Insights', icon: Users },
  { id: 'scenarios', index: '06', label: 'Strategic Scenarios', icon: Compass },
  { id: 'methodology', index: '07', label: 'Methodology & Data', icon: FileText }
];

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { currentPage, setCurrentPage } = useFilters();

  const handleNavClick = (id: PageId) => {
    setCurrentPage(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#091122] text-slate-300 border-r border-[#1a253c] flex flex-col justify-between transition-transform duration-200 ease-in-out
        lg:static lg:translate-x-0
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Top Header / Branding */}
        <div>
          <div className="p-5 border-b border-[#1a253c]">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-extrabold tracking-tight text-white text-base font-sans">
                  ZIPPTO
                </div>
                <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mt-0.5">
                  NIGHT OPERATIONS INTELLIGENCE
                </div>
              </div>

              <button 
                onClick={() => setMobileOpen(false)}
                className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Analysis Scope Context */}
          <div className="px-5 py-3.5 bg-[#0d172e] border-b border-[#1a253c] text-xs">
            <div className="flex items-center justify-between text-slate-400 font-mono text-[10px] tracking-wider uppercase">
              <span>EVALUATION HORIZON</span>
              <span className="text-slate-300">56 NIGHTS</span>
            </div>
            <div className="text-white font-medium text-xs mt-1">
              Sep 28 – Nov 22, 2026 (W9–W16)
            </div>
            <div className="text-slate-400 text-[11px] mt-0.5">
              4 Cities · 16 Dark Stores · 00:00–04:00 IST
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="p-3 space-y-1">
            <div className="px-3 py-1.5 text-[10px] font-mono tracking-wider text-slate-400 uppercase">
              Analytics Modules
            </div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded text-xs font-medium transition-colors text-left
                    ${isActive 
                      ? 'bg-[#142346] text-white border-l-2 border-amber-500 font-semibold' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#0d172e] border-l-2 border-transparent'
                    }
                  `}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="font-mono text-[11px] text-slate-400 w-4">{item.index}</span>
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Institutional Verification Footer */}
        <div className="p-4 border-t border-[#1a253c] bg-[#070d1a] text-[11px]">
          <div className="flex items-center gap-1.5 text-emerald-400 font-medium mb-1">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Validated Analytics Package</span>
          </div>
          <div className="text-slate-400 text-[11px] leading-relaxed">
            114 Notebook Assertions Passed · DuckDB & Pandas Parity · Answer Sheet V1.1
          </div>
          <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-[#1a253c] text-[10px] font-mono text-slate-400">
            <span>AUDIT V1.1 PASS</span>
            <span>16-WEEK BASE</span>
          </div>
        </div>
      </aside>
    </>
  );
};
