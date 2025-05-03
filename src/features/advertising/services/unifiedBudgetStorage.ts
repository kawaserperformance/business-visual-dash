
import { toast } from "@/components/ui/sonner";
import { BudgetPlan } from "../types/budget-plan";
import { Scenario } from "../types";
import { UnifiedBudgetPlan, scenarioToUnifiedPlan, budgetPlanToUnifiedPlan } from "../types/unified-budget";

// Local storage key
const UNIFIED_BUDGET_PLANS_KEY = 'unified_budget_plans';
const CURRENT_PLAN_KEY = 'current_unified_budget_plan';

interface StorageResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Save a unified budget plan to local storage
 */
export const saveUnifiedBudgetPlan = (plan: UnifiedBudgetPlan): StorageResponse<UnifiedBudgetPlan> => {
  try {
    // Get existing plans
    const existingPlansJson = localStorage.getItem(UNIFIED_BUDGET_PLANS_KEY);
    const existingPlans: UnifiedBudgetPlan[] = existingPlansJson ? JSON.parse(existingPlansJson) : [];
    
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
    localStorage.setItem(UNIFIED_BUDGET_PLANS_KEY, JSON.stringify(existingPlans));
    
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
 * Get all saved unified budget plans
 */
export const getAllUnifiedBudgetPlans = (): StorageResponse<UnifiedBudgetPlan[]> => {
  try {
    const plansJson = localStorage.getItem(UNIFIED_BUDGET_PLANS_KEY);
    const plans: UnifiedBudgetPlan[] = plansJson ? JSON.parse(plansJson) : [];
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
 * Get the current unified budget plan
 */
export const getCurrentUnifiedPlan = (): StorageResponse<UnifiedBudgetPlan | null> => {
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
 * Delete a unified budget plan
 */
export const deleteUnifiedPlan = (id: string): StorageResponse<void> => {
  try {
    // Get existing plans
    const plansJson = localStorage.getItem(UNIFIED_BUDGET_PLANS_KEY);
    if (!plansJson) return { success: true };
    
    const plans = JSON.parse(plansJson);
    const updatedPlans = plans.filter((p: UnifiedBudgetPlan) => p.id !== id);
    
    // Update storage
    localStorage.setItem(UNIFIED_BUDGET_PLANS_KEY, JSON.stringify(updatedPlans));
    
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

/**
 * Import existing plans from the old storage format
 */
export const importExistingPlans = (): StorageResponse<UnifiedBudgetPlan[]> => {
  try {
    const unifiedPlans: UnifiedBudgetPlan[] = [];
    
    // Import from budget-planner storage
    const budgetPlansJson = localStorage.getItem('budget_plans');
    if (budgetPlansJson) {
      try {
        const budgetPlans: Scenario[] = JSON.parse(budgetPlansJson);
        budgetPlans.forEach(plan => {
          unifiedPlans.push(scenarioToUnifiedPlan(plan));
        });
      } catch (e) {
        console.error("Error parsing budget plans:", e);
      }
    }
    
    // Import from ad-budget-allocation storage
    const adBudgetPlansJson = localStorage.getItem('budget_plans');
    if (adBudgetPlansJson) {
      try {
        const adBudgetPlans: BudgetPlan[] = JSON.parse(adBudgetPlansJson);
        adBudgetPlans.forEach(plan => {
          // Check if we already imported a plan with this ID
          const existingPlanIndex = unifiedPlans.findIndex(p => p.id === plan.id);
          if (existingPlanIndex === -1) {
            unifiedPlans.push(budgetPlanToUnifiedPlan(plan));
          }
        });
      } catch (e) {
        console.error("Error parsing ad budget plans:", e);
      }
    }
    
    // Save unified plans to storage
    if (unifiedPlans.length > 0) {
      localStorage.setItem(UNIFIED_BUDGET_PLANS_KEY, JSON.stringify(unifiedPlans));
    }
    
    return {
      success: true,
      data: unifiedPlans
    };
  } catch (error) {
    console.error('Error importing existing plans:', error);
    return {
      success: false,
      error: 'حدث خطأ أثناء استيراد الخطط الموجودة',
      data: []
    };
  }
};
