
import { toast } from "@/components/ui/sonner";
import { BudgetPlan } from "../types/budget-plan";
import { Scenario } from "../types";

// Local storage keys
const BUDGET_PLANS_KEY = 'budget_plans';
const CURRENT_PLAN_KEY = 'current_budget_plan';

// Interface for storage service responses
interface StorageResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Save a budget plan to local storage
 */
export const saveBudgetPlan = (plan: BudgetPlan): StorageResponse<BudgetPlan> => {
  try {
    // Get existing plans
    const existingPlansJson = localStorage.getItem(BUDGET_PLANS_KEY);
    const existingPlans: BudgetPlan[] = existingPlansJson ? JSON.parse(existingPlansJson) : [];
    
    // Check if plan with same ID exists
    const existingPlanIndex = existingPlans.findIndex(p => p.id === plan.id);
    
    if (existingPlanIndex !== -1) {
      // Update existing plan
      existingPlans[existingPlanIndex] = plan;
    } else {
      // Add new plan
      existingPlans.push(plan);
    }
    
    // Save updated plans
    localStorage.setItem(BUDGET_PLANS_KEY, JSON.stringify(existingPlans));
    
    // Save as current plan
    localStorage.setItem(CURRENT_PLAN_KEY, JSON.stringify(plan));
    
    return {
      success: true,
      data: plan
    };
  } catch (error) {
    console.error('Error saving budget plan:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء حفظ الخطة'
    };
  }
};

/**
 * Save a scenario to local storage
 */
export const saveScenario = (scenario: Scenario): StorageResponse<Scenario> => {
  try {
    // Get existing scenarios
    const existingPlansJson = localStorage.getItem(BUDGET_PLANS_KEY);
    const existingPlans: Scenario[] = existingPlansJson ? JSON.parse(existingPlansJson) : [];
    
    // Check if scenario with same ID exists
    const existingPlanIndex = existingPlans.findIndex(p => p.id === scenario.id);
    
    if (existingPlanIndex !== -1) {
      // Update existing scenario
      existingPlans[existingPlanIndex] = scenario;
    } else {
      // Add new scenario
      existingPlans.push(scenario);
    }
    
    // Save updated scenarios
    localStorage.setItem(BUDGET_PLANS_KEY, JSON.stringify(existingPlans));
    
    // Save as current scenario
    localStorage.setItem(CURRENT_PLAN_KEY, JSON.stringify(scenario));
    
    return {
      success: true,
      data: scenario
    };
  } catch (error) {
    console.error('Error saving scenario:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء حفظ السيناريو'
    };
  }
};

/**
 * Get all saved budget plans
 */
export const getAllBudgetPlans = (): StorageResponse<BudgetPlan[]> => {
  try {
    const plansJson = localStorage.getItem(BUDGET_PLANS_KEY);
    const plans = plansJson ? JSON.parse(plansJson) : [];
    return {
      success: true,
      data: plans
    };
  } catch (error) {
    console.error('Error getting budget plans:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء استرجاع الخطط المحفوظة',
      data: []
    };
  }
};

/**
 * Get all saved scenarios
 */
export const getAllScenarios = (): StorageResponse<Scenario[]> => {
  try {
    const scenariosJson = localStorage.getItem(BUDGET_PLANS_KEY);
    const scenarios = scenariosJson ? JSON.parse(scenariosJson) : [];
    return {
      success: true,
      data: scenarios
    };
  } catch (error) {
    console.error('Error getting scenarios:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء استرجاع السيناريوهات المحفوظة',
      data: []
    };
  }
};

/**
 * Get the current budget plan
 */
export const getCurrentPlan = (): StorageResponse<BudgetPlan | null> => {
  try {
    const planJson = localStorage.getItem(CURRENT_PLAN_KEY);
    if (!planJson) return { success: true, data: null };
    
    const plan = JSON.parse(planJson);
    return {
      success: true,
      data: plan
    };
  } catch (error) {
    console.error('Error getting current plan:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء استرجاع الخطة الحالية',
      data: null
    };
  }
};

/**
 * Delete a budget plan or scenario
 */
export const deletePlan = (id: string): StorageResponse<void> => {
  try {
    // Get existing plans
    const plansJson = localStorage.getItem(BUDGET_PLANS_KEY);
    if (!plansJson) return { success: true };
    
    const plans = JSON.parse(plansJson);
    const updatedPlans = plans.filter((p: BudgetPlan | Scenario) => p.id !== id);
    
    // Update storage
    localStorage.setItem(BUDGET_PLANS_KEY, JSON.stringify(updatedPlans));
    
    // If current plan was deleted, clear current plan
    const currentPlanJson = localStorage.getItem(CURRENT_PLAN_KEY);
    if (currentPlanJson) {
      const currentPlan = JSON.parse(currentPlanJson);
      if (currentPlan.id === id) {
        localStorage.removeItem(CURRENT_PLAN_KEY);
      }
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting plan:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء حذف الخطة'
    };
  }
};
