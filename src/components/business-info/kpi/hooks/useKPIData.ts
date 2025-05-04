
import { useMemo } from "react";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";

export const useKPIData = (
  businessParams: BusinessParams, 
  calculationResults: CalculationResults
) => {
  // Generate sample trend data with more consistent patterns
  const salesTrendData = useMemo(() => {
    const baseGrowthRate = 1.03; // 3% monthly growth
    const seasonalEffect = [1.0, 0.95, 1.05, 1.1, 1.15, 1.2, 1.25, 1.2, 1.15, 1.1, 1.05, 1.0]; // Seasonal pattern
    
    return Array.from({ length: 12 }, (_, i) => {
      const monthFactor = Math.pow(baseGrowthRate, i) * seasonalEffect[i];
      const sales = calculationResults.totalMonthlySales * monthFactor;
      const profit = calculationResults.monthlyProfit * (monthFactor - 0.1); // Profits grow slightly slower than sales
      
      return {
        month: `${i + 1}`,
        sales,
        profit,
      };
    });
  }, [calculationResults.totalMonthlySales, calculationResults.monthlyProfit]);

  // Generate cost breakdown data with more meaningful colors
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

  // Monthly cost data over time for the bar chart
  const monthlyCostData = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const month = i + 1;
      const variationFactor = 0.9 + (Math.random() * 0.2);
      
      return {
        name: `شهر ${month}`,
        "التكاليف الثابتة": businessParams.monthlyFixedCost * variationFactor,
        "التكاليف المتغيرة": calculationResults.monthlyVariableCost * variationFactor,
        "تكاليف التسويق": calculationResults.totalMarketingCost * variationFactor,
      };
    });
  }, [businessParams.monthlyFixedCost, calculationResults.monthlyVariableCost, calculationResults.totalMarketingCost]);
  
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
    monthlyCostData,
    breakEvenProgress,
    breakEvenUnits: calculationResults.breakEvenUnits,
    profitMargin,
  };
};
