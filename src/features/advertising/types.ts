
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
}

export type ResultMetrics = {
  expectedSales: number;
  openDeals: number;
  sql: number;
  mql: number;
  spendingPercentage: number;
  conversionValue: number;
  sqlConversion: number;
  mqlConversion: number;
}

export interface Scenario {
  name: string;
  budget: number;
  rows: BudgetRow[];
}
