
import { BudgetRow, Platform } from "../types";
import { ResultMetrics } from "../types";
import { UnifiedBudgetPlan, UnifiedBudgetScenario } from "../types/unified-budget";

// Add the missing export
export const unifiedPlanToScenario = (plan: UnifiedBudgetPlan): UnifiedBudgetScenario => {
  return {
    id: plan.id,
    name: plan.name,
    totalBudget: plan.totalBudget,
    description: `تم إنشاؤه في ${new Date(plan.createdAt).toLocaleDateString('ar-SA')}`
  };
};

export const saveUnifiedBudgetPlan = (plan: UnifiedBudgetPlan): Promise<void> => {
  return new Promise((resolve) => {
    const existingPlans = getUnifiedBudgetPlans();
    
    // Check if plan with this ID already exists
    const planIndex = existingPlans.findIndex(p => p.id === plan.id);
    
    if (planIndex >= 0) {
      // Update existing plan
      existingPlans[planIndex] = {
        ...plan,
        updatedAt: new Date().toISOString()
      };
    } else {
      // Add new plan
      existingPlans.push({
        ...plan,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    
    // Save to localStorage
    localStorage.setItem('unifiedBudgetPlans', JSON.stringify(existingPlans));
    setTimeout(resolve, 300);
  });
};

export const getUnifiedBudgetPlans = (): UnifiedBudgetPlan[] => {
  try {
    const plans = localStorage.getItem('unifiedBudgetPlans');
    return plans ? JSON.parse(plans) : [];
  } catch (error) {
    console.error('Error retrieving unified budget plans:', error);
    return [];
  }
};

export const deleteUnifiedBudgetPlan = (planId: string): Promise<void> => {
  return new Promise((resolve) => {
    const existingPlans = getUnifiedBudgetPlans();
    const updatedPlans = existingPlans.filter(plan => plan.id !== planId);
    localStorage.setItem('unifiedBudgetPlans', JSON.stringify(updatedPlans));
    setTimeout(resolve, 300);
  });
};
