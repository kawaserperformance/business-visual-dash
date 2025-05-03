
import { supabase } from "@/integrations/supabase/client";
import { BudgetRow } from "../types";
import { ResultMetrics } from "../types";
import { UnifiedBudgetPlan, UnifiedBudgetScenario } from "../types/unified-budget";
import { Platform } from "../types/budget-plan";

// Add the missing export
export const unifiedPlanToScenario = (plan: UnifiedBudgetPlan): UnifiedBudgetScenario => {
  return {
    id: plan.id,
    name: plan.name,
    totalBudget: plan.totalBudget,
    description: `تم إنشاؤه في ${new Date(plan.createdAt).toLocaleDateString('ar-SA')}`
  };
};

export const saveUnifiedBudgetPlan = (plan: UnifiedBudgetPlan): { success: boolean; error?: string } => {
  try {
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
    return { success: true };
  } catch (error) {
    console.error('Error saving unified budget plan:', error);
    return { success: false, error: 'Failed to save the budget plan' };
  }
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

// Add the missing functions
export const getAllUnifiedBudgetPlans = (): { success: boolean; data?: UnifiedBudgetPlan[]; error?: string } => {
  try {
    const plans = getUnifiedBudgetPlans();
    return { success: true, data: plans };
  } catch (error) {
    return { success: false, error: 'Failed to get budget plans' };
  }
};

export const deleteUnifiedPlan = (planId: string): { success: boolean; error?: string } => {
  try {
    const existingPlans = getUnifiedBudgetPlans();
    const updatedPlans = existingPlans.filter(plan => plan.id !== planId);
    localStorage.setItem('unifiedBudgetPlans', JSON.stringify(updatedPlans));
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Failed to delete budget plan' };
  }
};

export const getCurrentPlan = (): { success: boolean; data?: UnifiedBudgetPlan; error?: string } => {
  try {
    const currentPlanId = localStorage.getItem('currentUnifiedBudgetPlanId');
    if (!currentPlanId) return { success: false, error: 'No current plan found' };
    
    const plans = getUnifiedBudgetPlans();
    const currentPlan = plans.find(plan => plan.id === currentPlanId);
    
    if (!currentPlan) return { success: false, error: 'Current plan not found' };
    
    return { success: true, data: currentPlan };
  } catch (error) {
    return { success: false, error: 'Failed to get current plan' };
  }
};

// Add missing export for importExistingPlans
export const importExistingPlans = (plans: UnifiedBudgetPlan[]): { success: boolean; error?: string } => {
  try {
    const existingPlans = getUnifiedBudgetPlans();
    
    // Merge imported plans with existing ones, avoiding duplicates
    const mergedPlans = [...existingPlans];
    
    for (const importedPlan of plans) {
      const existingIndex = mergedPlans.findIndex(p => p.id === importedPlan.id);
      
      if (existingIndex >= 0) {
        // Update existing plan if it's older
        if (new Date(importedPlan.updatedAt) > new Date(mergedPlans[existingIndex].updatedAt)) {
          mergedPlans[existingIndex] = importedPlan;
        }
      } else {
        // Add new plan
        mergedPlans.push(importedPlan);
      }
    }
    
    localStorage.setItem('unifiedBudgetPlans', JSON.stringify(mergedPlans));
    return { success: true };
  } catch (error) {
    console.error('Error importing budget plans:', error);
    return { success: false, error: 'Failed to import budget plans' };
  }
};
