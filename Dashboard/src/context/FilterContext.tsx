import React, { createContext, useContext, useState, ReactNode } from 'react';
import { GlobalFilterState, CityFilter, DaypartFilter, HourFilter, ExperimentArmFilter, TimeWindowFilter, PageId } from '../types/filters';

interface FilterContextType {
  filters: GlobalFilterState;
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  setCity: (city: CityFilter) => void;
  setDaypart: (daypart: DaypartFilter) => void;
  setHour: (hour: HourFilter) => void;
  setExperimentArm: (arm: ExperimentArmFilter) => void;
  setTimeWindow: (window: TimeWindowFilter) => void;
  resetFilters: () => void;
  activeFilterCount: number;
}

const defaultFilters: GlobalFilterState = {
  city: 'all',
  daypart: 'all',
  hour: 'all',
  experimentArm: 'all',
  timeWindow: 'post_launch_8_weeks'
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<GlobalFilterState>(defaultFilters);
  const [currentPage, setCurrentPage] = useState<PageId>('overview');

  const setCity = (city: CityFilter) => setFilters(prev => ({ ...prev, city }));
  const setDaypart = (daypart: DaypartFilter) => setFilters(prev => ({ ...prev, daypart }));
  const setHour = (hour: HourFilter) => setFilters(prev => ({ ...prev, hour }));
  const setExperimentArm = (experimentArm: ExperimentArmFilter) => setFilters(prev => ({ ...prev, experimentArm }));
  const setTimeWindow = (timeWindow: TimeWindowFilter) => setFilters(prev => ({ ...prev, timeWindow }));
  const resetFilters = () => setFilters(defaultFilters);

  const activeFilterCount = 
    (filters.city !== 'all' ? 1 : 0) +
    (filters.daypart !== 'all' ? 1 : 0) +
    (filters.hour !== 'all' ? 1 : 0) +
    (filters.experimentArm !== 'all' ? 1 : 0) +
    (filters.timeWindow !== 'post_launch_8_weeks' ? 1 : 0);

  return (
    <FilterContext.Provider value={{
      filters,
      currentPage,
      setCurrentPage,
      setCity,
      setDaypart,
      setHour,
      setExperimentArm,
      setTimeWindow,
      resetFilters,
      activeFilterCount
    }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = (): FilterContextType => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};
