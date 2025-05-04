
import { useMemo } from "react";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";

export const useKPIData = (
  businessParams: BusinessParams, 
  calculationResults: CalculationResults
) => {
  // Generate sample trend data
  const salesTrendData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: `${i + 1}`,
      sales: calculationResults.totalMonthlySales * (0.9 + Math.random() * 0.2),
      profit: calculationResults.monthlyProfit * (0.85 + Math.random() * 0.3),
    }));
  }, [calculationResults.totalMonthlySales, calculationResults.monthlyProfit]);

  // Generate cost breakdown data
  const costBreakdownData = [
    { 
      name: "التكاليف الثابتة", 
      value: businessParams.monthlyFixedCost,
      fill: "#1E40AF"
    },
    { 
      name: "التكاليف المتغيرة", 
      value: calculationResults.monthlyVariableCost,
      fill: "#3B82F6" 
    },
    { 
      name: "تكاليف التسويق", 
      value: calculationResults.totalMarketingCost,
      fill: "#60A5FA" 
    },
  ];
  
  // Break-even progress calculation
  const breakEvenProgress = Math.min(
    (businessParams.monthlyUnits / calculationResults.breakEvenUnits) * 100, 
    100
  );
  
  // Profit margin calculation (as percentage)
  const profitMargin = (calculationResults.monthlyProfit / calculationResults.totalMonthlySales) * 100;

  return {
    salesTrendData,
    costBreakdownData,
    breakEvenProgress,
    breakEvenUnits: calculationResults.breakEvenUnits,
    profitMargin,
  };
};
