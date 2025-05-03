
import { Platform } from "./budget-plan";
import { BudgetRow } from "../types";
import { ResultMetrics } from "../types";

// Define the UnifiedBudgetPlan type here to fix missing export error
export interface UnifiedBudgetPlan {
  id: string;
  name: string;
  totalBudget: number;
  budgetRows: BudgetRow[];
  platforms: Platform[];
  resultMetrics: ResultMetrics;
  createdAt: string;
  updatedAt: string;
  isPlatformBased?: boolean;
  generalStrategy?: string[];
}

export type UnifiedBudgetScenario = {
  id: string;
  name: string;
  totalBudget: number;
  description?: string;
};

export interface UnifiedBudgetState {
  plans: UnifiedBudgetPlan[];
  currentPlan: UnifiedBudgetPlan | null;
  loading: boolean;
  error: string | null;
}
