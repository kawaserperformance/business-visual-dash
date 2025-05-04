
import { FinancialPlan } from "@/types/business-info";

export const calculateFinancialPlanCompletion = (data: FinancialPlan): number => {
  let completedFields = 0;
  let totalFields = 0;
  
  const fields = [
    'monthlyFixedCost',
    'monthlyVariableCostMargin',
    'expectedMonthlyUnits',
    'expectedRevenueGrowth',
    'initialInvestment',
    'breakEvenTimeframe'
  ];
  
  for (const field of fields) {
    totalFields++;
    if (data[field as keyof typeof data] !== undefined && 
        data[field as keyof typeof data] !== null && 
        String(data[field as keyof typeof data]).trim() !== '') {
      completedFields++;
    }
  }
  
  return Math.round((completedFields / totalFields) * 100);
};
