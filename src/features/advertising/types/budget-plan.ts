
import { BudgetRow, ResultMetrics } from "./index";

export interface Platform {
  id: string;
  name: string;
  percentage: number;
  isSelected: boolean;
  budget: number;
  funnelStages: {
    tofu: { percentage: number; budget: number; objective: string };
    mofu: { percentage: number; budget: number; objective: string };
    bofu: { percentage: number; budget: number; objective: string };
  };
  strategy: string[];
}

export interface BudgetPlan {
  id: string;
  name: string;
  totalBudget: number;
  platforms: Platform[];
  createdAt: Date;
  generalStrategy: string[];
}

export interface BudgetRowWithPlatform extends BudgetRow {
  platform: string;
  platformName: string;
  funnelStage: string;
}

export interface InsightsData {
  budgetRows: BudgetRowWithPlatform[];
  resultMetrics: ResultMetrics;
}
