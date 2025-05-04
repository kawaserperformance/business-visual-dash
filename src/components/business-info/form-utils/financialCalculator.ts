
import { FinancialPlan } from "@/types/business-info";

/**
 * Calculate the completion percentage of financial plan data
 * @param financialPlan The financial plan data
 * @returns Completion percentage from 0 to 100
 */
export const calculateFinancialPlanCompletion = (
  financialPlan: FinancialPlan | null
): number => {
  if (!financialPlan) return 0;

  let totalFields = 0;
  let completedFields = 0;

  // Check initial investment
  if (financialPlan.initialInvestment !== undefined && financialPlan.initialInvestment !== null) {
    totalFields++;
    if (typeof financialPlan.initialInvestment === 'number' && financialPlan.initialInvestment > 0) {
      completedFields++;
    }
  }

  // Check monthly fixed cost
  if (financialPlan.monthlyFixedCost !== undefined) {
    totalFields++;
    if (typeof financialPlan.monthlyFixedCost === 'number' && financialPlan.monthlyFixedCost > 0) {
      completedFields++;
    }
  }

  // Check variable costs
  if (financialPlan.variableCosts !== undefined) {
    totalFields++;
    if (Array.isArray(financialPlan.variableCosts) && financialPlan.variableCosts.length > 0) {
      completedFields++;
    }
  }

  // Check revenue streams
  if (financialPlan.revenueStreams !== undefined) {
    totalFields++;
    if (Array.isArray(financialPlan.revenueStreams) && financialPlan.revenueStreams.length > 0) {
      completedFields++;
    }
  }

  // Check startup costs
  if (financialPlan.startupCosts !== undefined) {
    totalFields++;
    if (Array.isArray(financialPlan.startupCosts) && financialPlan.startupCosts.length > 0) {
      completedFields++;
    }
  }

  // Check financial goals
  if (financialPlan.financialGoals && financialPlan.financialGoals.length > 0) {
    totalFields++;
    completedFields++;
  }

  // Check ROI calculation
  if (financialPlan.estimatedROI !== undefined) {
    totalFields++;
    if (financialPlan.estimatedROI > 0) {
      completedFields++;
    }
  }

  // Check break-even point
  if (financialPlan.breakEvenPoint !== undefined) {
    totalFields++;
    if (financialPlan.breakEvenPoint > 0) {
      completedFields++;
    }
  }

  if (totalFields === 0) return 0;
  return Math.round((completedFields / totalFields) * 100);
};
