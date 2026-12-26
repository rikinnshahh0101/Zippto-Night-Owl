export type CityFilter = 'all' | 'Bengaluru' | 'Mumbai' | 'Gurugram' | 'Hyderabad';
export type DaypartFilter = 'all' | 'night' | 'day';
export type HourFilter = 'all' | '0' | '1' | '2' | '3';
export type ExperimentArmFilter = 'all' | 'free_delivery' | 'control';
export type TimeWindowFilter = 'post_launch_8_weeks' | 'all_16_weeks';

export interface GlobalFilterState {
  city: CityFilter;
  daypart: DaypartFilter;
  hour: HourFilter;
  experimentArm: ExperimentArmFilter;
  timeWindow: TimeWindowFilter;
}

export type PageId = 
  | 'overview' 
  | 'city-economics' 
  | 'hourly' 
  | 'experiment' 
  | 'customer-insights' 
  | 'scenarios' 
  | 'methodology';
