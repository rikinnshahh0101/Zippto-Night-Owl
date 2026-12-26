import React, { useState } from 'react';
import { FilterProvider, useFilters } from './context/FilterContext';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { Overview } from './pages/Overview';
import { CityEconomics } from './pages/CityEconomics';
import { HourlyAnalysis } from './pages/HourlyAnalysis';
import { Experiment } from './pages/Experiment';
import { CustomerInsights } from './pages/CustomerInsights';
import { Scenarios } from './pages/Scenarios';
import { Methodology } from './pages/Methodology';
import { ShieldCheck, Database, Layers } from 'lucide-react';

const DashboardContent: React.FC = () => {
  const { currentPage } = useFilters();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Overview />;
      case 'city-economics':
        return <CityEconomics />;
      case 'hourly':
        return <HourlyAnalysis />;
      case 'experiment':
        return <Experiment />;
      case 'customer-insights':
        return <CustomerInsights />;
      case 'scenarios':
        return <Scenarios />;
      case 'methodology':
        return <Methodology />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfaf8] flex flex-col lg:flex-row font-sans text-stone-900 antialiased selection:bg-amber-500/20 selection:text-amber-900">
      {/* Persistent Sidebar */}
      <Sidebar 
        mobileOpen={mobileSidebarOpen} 
        setMobileOpen={setMobileSidebarOpen} 
      />

      {/* Main Viewport */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <TopBar onOpenMobileSidebar={() => setMobileSidebarOpen(true)} />

        <main className="flex-1 px-4 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {renderCurrentPage()}
        </main>

        {/* Global Institutional Footer */}
        <footer className="border-t border-stone-200 bg-white px-4 lg:px-8 py-4 text-xs text-stone-500 font-sans">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-bold font-mono text-stone-900 tracking-tight">ZIPPTO | NIGHT OPERATIONS INTELLIGENCE</span>
              <span className="text-stone-300">|</span>
              <span className="text-stone-500">Executive Decision Support System</span>
            </div>

            <div className="flex items-center gap-4 text-[11px] font-mono text-stone-500">
              <span className="flex items-center gap-1 text-[#15803d] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Validated Analytics Package
              </span>
              <span>114 Notebook Assertions Passed</span>
              <span>IST Timezone Normalized</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <FilterProvider>
      <DashboardContent />
    </FilterProvider>
  );
}
