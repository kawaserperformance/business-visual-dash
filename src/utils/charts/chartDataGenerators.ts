
import { BusinessParams, CalculationResults } from "../types/business";

/**
 * Generate break even chart data
 * @param businessParams Business parameters
 * @param results Calculation results
 */
export const generateBreakEvenChartData = (businessParams: BusinessParams, results: CalculationResults) => {
  const { monthlyFixedCost } = businessParams;
  const { unitCostWithVariable, sellingPrice, breakEvenUnits } = results;
  
  // Generate chart data around the break-even point
  const maxUnits = Math.max(businessParams.monthlyUnits, Math.ceil(breakEvenUnits * 1.5));
  const increment = Math.max(1, Math.floor(maxUnits / 20));
  
  return Array.from({ length: 20 }, (_, i) => {
    const units = i * increment;
    const revenue = units * sellingPrice;
    const totalCost = monthlyFixedCost + (units * unitCostWithVariable);
    const profit = revenue - totalCost;
    
    return {
      units,
      revenue,
      totalCost,
      profit,
      isBreakEvenPoint: units >= breakEvenUnits && (units - increment) < breakEvenUnits
    };
  });
};

/**
 * Generate cost breakdown data for pie/donut charts
 * @param businessParams Business parameters
 * @param results Calculation results
 */
export const generateCostBreakdownData = (businessParams: BusinessParams, results: CalculationResults) => {
  const { monthlyFixedCost } = businessParams;
  
  // Calculate variable costs excluding marketing costs
  const variableCost = businessParams.monthlyUnits * businessParams.unitDirectCost * 
                       (1 + (businessParams.variableCostPercent / 100));
  
  // Get total marketing costs
  const marketingCost = results.totalMarketingCost || 0;
  
  // Advertising costs (part of marketing costs)
  const advertisingCost = results.totalMonthlySales * (businessParams.marketingCosts.advertisingCostPercent / 100);
  
  // Fixed costs excluding marketing
  const fixedNonMarketingCost = monthlyFixedCost;
  
  return [
    { name: "التكاليف الثابتة", value: fixedNonMarketingCost },
    { name: "التكاليف المتغيرة", value: variableCost },
    { name: "الإعلانات", value: advertisingCost },
    { name: "تكاليف التسويق الأخرى", value: marketingCost - advertisingCost }
  ];
};

/**
 * Generate marketing cost breakdown data
 * @param businessParams Business parameters
 * @param results Calculation results
 */
export const generateMarketingCostData = (businessParams: BusinessParams, results: CalculationResults) => {
  const { marketingCosts } = businessParams;
  
  // Advertising cost with tax calculation
  const advertisingCost = results.totalMonthlySales * (marketingCosts.advertisingCostPercent / 100);
  const advertisingTax = advertisingCost * marketingCosts.advertisingTaxRate;
  
  // Fixed marketing costs
  const contentCost = marketingCosts.contentProductionCost;
  const influencerCost = marketingCosts.influencerCost;
  const teamCost = marketingCosts.marketingTeamCost;
  
  return [
    { name: "تكلفة الإعلانات", value: advertisingCost },
    { name: "ضريبة الإعلانات", value: advertisingTax },
    { name: "إنتاج المحتوى", value: contentCost },
    { name: "التسويق بالمؤثرين", value: influencerCost },
    { name: "فريق التسويق", value: teamCost }
  ];
};
