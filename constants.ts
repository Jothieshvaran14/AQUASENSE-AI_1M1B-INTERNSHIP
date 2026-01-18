import { LocationType, WaterSource } from './types';

export const ACTIVITY_OPTIONS = [
  "Bathing/Showers",
  "Laundry",
  "Cooking & Dishwashing",
  "Gardening/Outdoor",
  "Car Washing",
  "Toilet Flushing",
  "Swimming Pool",
];

export const DEFAULT_FORM_DATA = {
  householdSize: 1,
  monthlyUsage: 0,
  activities: [] as string[],
  locationType: LocationType.URBAN,
  waterSource: WaterSource.MUNICIPAL,
};

export const MOCK_LOADING_STEPS = [
  "Analyzing water consumption patterns...",
  "Comparing against UN SDG 6 benchmarks...",
  "Identifying efficiency opportunities...",
  "Generating personalized sustainability report...",
];
