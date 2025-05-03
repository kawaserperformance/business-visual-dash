
import { BudgetRow, Scenario } from "../types";
import { BudgetPlan, Platform } from "../types/budget-plan";

/**
 * Unified budget model that combines both objective-based and platform-based approaches
 */
export interface UnifiedBudgetPlan {
  id: string;
  name: string;
  totalBudget: number;
  createdAt: Date;
  // Objective-based rows (from the original BudgetPlanner)
  budgetRows: BudgetRow[];
  // Platform-specific allocation (from AdBudgetAllocation)
  platforms: Platform[];
  // Flag to determine which approach is used
  isPlatformBased: boolean;
  // General marketing strategy points
  generalStrategy: string[];
}

/**
 * Convert a Scenario to a UnifiedBudgetPlan
 */
export const scenarioToUnifiedPlan = (scenario: Scenario): UnifiedBudgetPlan => {
  return {
    id: scenario.id || Date.now().toString(),
    name: scenario.name,
    totalBudget: scenario.budget,
    createdAt: scenario.createdAt ? new Date(scenario.createdAt) : new Date(),
    budgetRows: scenario.rows || [],
    platforms: [],
    isPlatformBased: false,
    generalStrategy: []
  };
};

/**
 * Convert a BudgetPlan to a UnifiedBudgetPlan
 */
export const budgetPlanToUnifiedPlan = (plan: BudgetPlan): UnifiedBudgetPlan => {
  return {
    id: plan.id,
    name: plan.name,
    totalBudget: plan.totalBudget,
    createdAt: plan.createdAt,
    budgetRows: [],
    platforms: plan.platforms,
    isPlatformBased: true,
    generalStrategy: plan.generalStrategy || []
  };
};

/**
 * Convert a UnifiedBudgetPlan back to a Scenario
 */
export const unifiedPlanToScenario = (plan: UnifiedBudgetPlan): Scenario => {
  return {
    id: plan.id,
    name: plan.name,
    budget: plan.totalBudget,
    rows: plan.budgetRows,
    createdAt: plan.createdAt.toISOString(),
    platforms: plan.isPlatformBased ? plan.platforms : undefined
  };
};

/**
 * Convert a UnifiedBudgetPlan back to a BudgetPlan
 */
export const unifiedPlanToBudgetPlan = (plan: UnifiedBudgetPlan): BudgetPlan => {
  return {
    id: plan.id,
    name: plan.name,
    totalBudget: plan.totalBudget,
    platforms: plan.platforms,
    createdAt: plan.createdAt,
    generalStrategy: plan.generalStrategy
  };
};
