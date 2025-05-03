
import { BusinessParams, CalculationResults } from '../types/business';

/**
 * Generate data points for break-even chart
 */
export function generateBreakEvenChartData(params: BusinessParams, results: CalculationResults) {
  const maxUnits = Math.max(params.monthlyUnits * 1.5, results.breakEvenUnits * 1.2);
  const dataPoints = 10;
  const unitStep = maxUnits / dataPoints;
  
  return Array.from({ length: dataPoints + 1 }, (_, i) => {
    const units = i * unitStep;
    const revenue = units * results.sellingPrice;
    const variableCost = units * params.unitDirectCost * (1 + params.variableCostMargin);
    const totalCost = params.monthlyFixedCost + variableCost + results.totalMarketingCost;
    const profit = revenue - totalCost;
    
    return {
      units: Math.round(units),
      revenue,
      totalCost,
      fixedCost: params.monthlyFixedCost + results.totalMarketingCost,
      profit
    };
  });
}

/**
 * Generate data for cost breakdown pie chart
 */
export function generateCostBreakdownData(params: BusinessParams, results: CalculationResults) {
  return [
    { name: "تكاليف ثابتة", value: params.monthlyFixedCost, color: "#2563eb" },
    { name: "تكاليف متغيرة", value: results.monthlyVariableCost, color: "#0d9488" },
    { name: "تكاليف التسويق", value: results.totalMarketingCost, color: "#7c3aed" }
  ];
}

/**
 * Generate data for marketing costs breakdown
 */
export function generateMarketingCostData(params: BusinessParams, results: CalculationResults) {
  return [
    { name: "الإعلانات", value: results.totalAdvertisingCost, color: "#2563eb" },
    { name: "إنتاج المحتوى", value: params.marketingCosts.contentProductionCost, color: "#0d9488" },
    { name: "المؤثرين", value: params.marketingCosts.influencerCost, color: "#7c3aed" },
    { name: "فريق التسويق", value: params.marketingCosts.marketingTeamCost, color: "#f59e0b" }
  ];
}
