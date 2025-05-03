
import { BusinessParams, CalculationResults } from '../types/business';

/**
 * Generate data points for break-even chart
 */
export function generateBreakEvenChartData(params: BusinessParams, results: CalculationResults) {
  // Change from const to let since we need to reassign this value
  let maxUnits = Math.max(params.monthlyUnits * 1.5, results.breakEvenUnits * 1.2);
  
  // If target profit is set and is significant, make sure chart includes those units
  if (results.targetProfitUnits && results.targetProfitUnits > maxUnits * 0.8) {
    maxUnits = results.targetProfitUnits * 1.2;
  }
  
  // تقليل عدد نقاط البيانات للشاشات الصغيرة لتحسين الأداء
  // استخدم عدد نقاط أقل للهواتف المحمولة، والمزيد من النقاط للشاشات الأكبر
  const dataPoints = window.innerWidth < 768 ? 8 : 10;
  const unitStep = maxUnits / dataPoints;
  
  // Calculate fixed costs (monthly fixed costs + fixed marketing costs)
  const fixedCosts = params.monthlyFixedCost + results.fixedMarketingCost;
  
  return Array.from({ length: dataPoints + 1 }, (_, i) => {
    const units = i * unitStep;
    const revenue = units * results.sellingPrice;
    
    // Variable costs include unit direct costs with margin and advertising costs
    const variableCost = units * params.unitDirectCost * (1 + params.variableCostMargin);
    const advertisingCost = revenue * (params.marketingCosts.advertisingCostPercentage / 100);
    
    const totalCost = fixedCosts + variableCost + advertisingCost;
    const profit = revenue - totalCost;
    
    return {
      units: Math.round(units),
      revenue,
      totalCost,
      fixedCost: fixedCosts,
      profit: Math.max(profit, -fixedCosts) // Limit negative profit to fixed costs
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
  // Calculate advertising cost correctly based on percentage of total monthly sales
  const advertisingCost = params.marketingCosts.advertisingCostPercentage * results.totalMonthlySales / 100;
  
  return [
    { name: "الإعلانات", value: advertisingCost, color: "#2563eb" },
    { name: "إنتاج المحتوى", value: params.marketingCosts.contentProductionCost, color: "#0d9488" },
    { name: "المؤثرين", value: params.marketingCosts.influencerCost, color: "#7c3aed" },
    { name: "فريق التسويق", value: params.marketingCosts.marketingTeamCost, color: "#f59e0b" }
  ].filter(item => item.value > 0); // Only include items with positive values
}
