
import { FinancialPlan } from "@/types/business-info";

export const calculateFinancialPlanCompletion = (data: FinancialPlan): number => {
  let completedFields = 0;
  let totalFields = 0;
  
  // Required fields with higher weight
  const requiredFields = [
    'monthlyFixedCost', 
    'monthlyVariableCostMargin', 
    'expectedMonthlyUnits', 
    'initialInvestment'
  ];
  
  // Optional fields with lower weight
  const optionalFields = [
    'expectedRevenueGrowth',
    'breakEvenTimeframe'
  ];
  
  // Check required fields (2 points each)
  for (const field of requiredFields) {
    totalFields += 2;
    if (data[field as keyof FinancialPlan] !== undefined && 
        data[field as keyof FinancialPlan] !== null && 
        data[field as keyof FinancialPlan] > 0) {
      completedFields += 2;
    }
  }
  
  // Check optional fields (1 point each)
  for (const field of optionalFields) {
    totalFields += 1;
    if (data[field as keyof FinancialPlan] !== undefined && 
        data[field as keyof FinancialPlan] !== null && 
        data[field as keyof FinancialPlan] > 0) {
      completedFields += 1;
    }
  }
  
  return Math.round((completedFields / totalFields) * 100);
};
