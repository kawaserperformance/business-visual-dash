
// Types for the budget allocation tool
export interface BudgetRow {
  id: string;
  objective: string;
  budget: number;
  percentage: number;
  costPerResult: number;
  results: number;
  cpm: number;
  impressions: number;
  isActive: boolean;
  platform?: string;
  platformName?: string;
  funnelStage?: string;
}

export interface ResultMetrics {
  expectedSales: number;
  openDeals: number;
  sql: number;
  mql: number;
  spendingPercentage: number;
  conversionValue: number;
  sqlConversion: number;
  mqlConversion: number;
}

export interface BudgetScenario {
  id: string;
  name: string;
  budget: number;
  rows: BudgetRow[];
  createdAt: Date;
}

export interface Scenario {
  id?: string;
  name: string;
  budget: number;
  rows: BudgetRow[];
  platforms?: any;
  createdAt?: string;
}
