export enum LocationType {
  URBAN = 'Urban',
  RURAL = 'Rural',
}

export enum WaterSource {
  MUNICIPAL = 'Municipal',
  BOREWELL = 'Borewell',
  MIXED = 'Mixed',
  TANKER = 'Tanker',
}

export enum RiskLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export interface WaterUsageData {
  householdSize: number;
  monthlyUsage: number; // in liters
  activities: string[];
  locationType: LocationType;
  waterSource: WaterSource;
}

export interface BenchmarkComparison {
  userUsage: number;
  efficientUsage: number;
  averageUsage: number;
}

export interface AnalysisReport {
  usageSummary: string;
  riskLevel: RiskLevel;
  riskJustification: string;
  benchmarkLogic: string;
  keyObservations: string[];
  recommendations: {
    title: string;
    description: string;
  }[];
  estimatedImpact: string;
  sustainabilityInsight: string;
  benchmarkComparison: BenchmarkComparison;
}