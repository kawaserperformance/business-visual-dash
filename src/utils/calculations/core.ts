
import { BusinessParams, CalculationResults } from '../types/business';

/**
 * Calculate business metrics based on input parameters
 */
export function calculateBusinessMetrics(params: BusinessParams): CalculationResults {
  // Calculate unit cost with variable margin
  const unitCostWithVariableMargin = params.unitDirectCost * (1 + params.variableCostMargin);
  
  // Calculate selling price with profit margin
  const sellingPrice = unitCostWithVariableMargin * (1 + params.profitMargin);
  
  // Calculate monthly sales revenue
  const totalMonthlySales = sellingPrice * params.monthlyUnits;
  
  // Calculate advertising cost based on sales percentage
  const advertisingCost = totalMonthlySales * (params.marketingCosts.advertisingCostPercentage / 100);
  
  // Calculate advertising tax amount
  const advertisingTaxAmount = advertisingCost * params.marketingCosts.advertisingTaxRate;
  
  // Calculate total advertising cost including tax
  const totalAdvertisingCost = advertisingCost + advertisingTaxAmount;
  
  // Calculate total marketing costs
  const totalMarketingCost = totalAdvertisingCost + 
    params.marketingCosts.contentProductionCost + 
    params.marketingCosts.influencerCost + 
    params.marketingCosts.marketingTeamCost;
  
  // Calculate monthly variable cost
  const monthlyVariableCost = unitCostWithVariableMargin * params.monthlyUnits;
  
  // Calculate total monthly cost including marketing
  const totalMonthlyCost = params.monthlyFixedCost + monthlyVariableCost + totalMarketingCost;
  
  // Calculate monthly profit
  const monthlyProfit = totalMonthlySales - totalMonthlyCost;
  
  // Calculate break-even point in units
  const contributionMarginPerUnit = sellingPrice - unitCostWithVariableMargin - (sellingPrice * (params.marketingCosts.advertisingCostPercentage / 100));
  const breakEvenUnits = (params.monthlyFixedCost + params.marketingCosts.contentProductionCost + 
    params.marketingCosts.influencerCost + params.marketingCosts.marketingTeamCost) / contributionMarginPerUnit;
  
  // Calculate break-even revenue
  const breakEvenRevenue = breakEvenUnits * sellingPrice;
  
  // Calculate ROI
  const investmentEstimate = params.monthlyFixedCost * 3; // Assuming 3 months of fixed costs as initial investment
  const annualProfit = monthlyProfit * 12;
  const roi = annualProfit / investmentEstimate * 100;
  
  // Calculate payback period (in months)
  const paybackPeriodMonths = monthlyProfit > 0 ? investmentEstimate / monthlyProfit : 999; // Avoid division by zero
  
  // حساب وحدات الربح المستهدف (إذا تم تحديده)
  let targetProfitUnits, targetProfitRevenue;
  if (params.targetProfit !== undefined) {
    // المبلغ المطلوب تغطيته = التكاليف الثابتة + الربح المستهدف
    const amountToCover = params.monthlyFixedCost + totalMarketingCost + params.targetProfit;
    targetProfitUnits = amountToCover / contributionMarginPerUnit;
    targetProfitRevenue = targetProfitUnits * sellingPrice;
  }
  
  // حساب هامش الأمان
  let marginOfSafety, marginOfSafetyPercentage, marginOfSafetyRevenue;
  if (params.monthlyUnits > breakEvenUnits) {
    marginOfSafety = params.monthlyUnits - breakEvenUnits;
    marginOfSafetyPercentage = (marginOfSafety / params.monthlyUnits) * 100;
    marginOfSafetyRevenue = marginOfSafety * sellingPrice;
  } else {
    marginOfSafety = 0;
    marginOfSafetyPercentage = 0;
    marginOfSafetyRevenue = 0;
  }
  
  // حساب توزيع الميزانية التسويقية على مستويات القمع التسويقي
  const funnelBudget = {
    tofu: totalMarketingCost * (params.funnelDistribution.tofu / 100),
    mofu: totalMarketingCost * (params.funnelDistribution.mofu / 100),
    bofu: totalMarketingCost * (params.funnelDistribution.bofu / 100)
  };
  
  return {
    unitCostWithVariableMargin,
    sellingPrice,
    monthlyVariableCost,
    totalMonthlySales,
    totalMonthlyCost,
    monthlyProfit,
    breakEvenUnits,
    breakEvenRevenue,
    totalMarketingCost,
    advertisingTaxAmount,
    totalAdvertisingCost,
    roi,
    paybackPeriodMonths,
    targetProfitUnits,
    targetProfitRevenue,
    marginOfSafety,
    marginOfSafetyPercentage,
    marginOfSafetyRevenue,
    funnelBudget
  };
}

/**
 * Calculate target profit units
 * حساب عدد الوحدات اللازمة لتحقيق ربح مستهدف محدد
 */
export function calculateTargetProfitUnits(
  fixedCosts: number, 
  contributionMarginPerUnit: number, 
  targetProfit: number
): number {
  return (fixedCosts + targetProfit) / contributionMarginPerUnit;
}

/**
 * Calculate margin of safety
 * حساب هامش الأمان (الفرق بين المبيعات الحالية ونقطة التعادل)
 */
export function calculateMarginOfSafety(
  currentUnits: number, 
  breakEvenUnits: number
): { units: number, percentage: number } {
  if (currentUnits <= breakEvenUnits) {
    return { units: 0, percentage: 0 };
  }
  
  const marginUnits = currentUnits - breakEvenUnits;
  const percentage = (marginUnits / currentUnits) * 100;
  
  return { units: marginUnits, percentage };
}

/**
 * حساب توزيع ميزانية التسويق على مستويات القمع التسويقي
 * Calculate the marketing budget distribution across funnel levels
 */
export function calculateFunnelBudget(
  totalMarketingBudget: number,
  funnelDistribution: { tofu: number; mofu: number; bofu: number }
): { tofu: number; mofu: number; bofu: number } {
  return {
    tofu: totalMarketingBudget * (funnelDistribution.tofu / 100),
    mofu: totalMarketingBudget * (funnelDistribution.mofu / 100),
    bofu: totalMarketingBudget * (funnelDistribution.bofu / 100)
  };
}
