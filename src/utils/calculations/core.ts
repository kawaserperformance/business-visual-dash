
import { BusinessParams, CalculationResults } from '../types/business';

/**
 * Calculate business metrics based on input parameters
 */
export function calculateBusinessMetrics(params: BusinessParams): CalculationResults {
  // Calculate unit cost with variable margin
  const unitCostWithVariableMargin = params.unitDirectCost * (1 + params.variableCostMargin);
  
  // Calculate selling price with profit margin
  const sellingPrice = unitCostWithVariableMargin * (1 + params.profitMargin);
  
  // Calculate contribution margin per unit (excluding advertising cost)
  const contributionMarginPerUnit = sellingPrice - unitCostWithVariableMargin;
  
  // Calculate advertising cost as percentage of selling price
  const advertisingPerUnitCost = sellingPrice * (params.marketingCosts.advertisingCostPercentage / 100);
  
  // Calculate real contribution margin per unit (including advertising cost)
  const realContributionMarginPerUnit = contributionMarginPerUnit - advertisingPerUnitCost;
  
  // Calculate monthly sales revenue
  const totalMonthlySales = sellingPrice * params.monthlyUnits;
  
  // Calculate advertising cost based on sales percentage
  const advertisingCost = totalMonthlySales * (params.marketingCosts.advertisingCostPercentage / 100);
  
  // Calculate advertising tax amount
  const advertisingTaxAmount = advertisingCost * params.marketingCosts.advertisingTaxRate;
  
  // Calculate total advertising cost including tax
  const totalAdvertisingCost = advertisingCost + advertisingTaxAmount;
  
  // Calculate total fixed marketing costs
  const fixedMarketingCost = 
    params.marketingCosts.contentProductionCost + 
    params.marketingCosts.influencerCost + 
    params.marketingCosts.marketingTeamCost;
  
  // Calculate monthly variable cost (excluding advertising which scales with sales)
  const monthlyVariableCost = unitCostWithVariableMargin * params.monthlyUnits;
  
  // Calculate total monthly cost
  const totalMonthlyCost = params.monthlyFixedCost + monthlyVariableCost + totalAdvertisingCost + fixedMarketingCost;
  
  // Calculate monthly profit
  const monthlyProfit = totalMonthlySales - totalMonthlyCost;
  
  // Calculate break-even point in units (fixed costs divided by real contribution margin)
  // Fixed costs include: monthly fixed costs + fixed marketing costs
  const fixedCosts = params.monthlyFixedCost + fixedMarketingCost;
  const breakEvenUnits = fixedCosts / realContributionMarginPerUnit;
  
  // Calculate break-even revenue
  const breakEvenRevenue = breakEvenUnits * sellingPrice;
  
  // Calculate total marketing cost (fixed + variable)
  const totalMarketingCost = totalAdvertisingCost + fixedMarketingCost;
  
  // Calculate ROI based on real investment data if available, otherwise use estimation
  const initialInvestment = params.initialInvestment || (params.monthlyFixedCost * 3); // Use actual investment if available
  const annualProfit = monthlyProfit * 12;
  const roi = annualProfit / initialInvestment * 100;
  
  // Calculate payback period (in months)
  const paybackPeriodMonths = monthlyProfit > 0 ? initialInvestment / monthlyProfit : 999; // Avoid division by zero
  
  // Calculate target profit units
  let targetProfitUnits, targetProfitRevenue;
  if (params.targetProfit !== undefined) {
    // Amount to cover = fixed costs + target profit
    targetProfitUnits = (fixedCosts + params.targetProfit) / realContributionMarginPerUnit;
    targetProfitRevenue = targetProfitUnits * sellingPrice;
  }
  
  // Calculate margin of safety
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
  
  // Calculate marketing budget distribution across funnel levels with proper percentage handling
  const funnelBudget = {
    tofu: totalMarketingCost * (params.funnelDistribution.tofu / 100),
    mofu: totalMarketingCost * (params.funnelDistribution.mofu / 100),
    bofu: totalMarketingCost * (params.funnelDistribution.bofu / 100)
  };
  
  return {
    unitCostWithVariableMargin,
    sellingPrice,
    contributionMarginPerUnit: realContributionMarginPerUnit, // Use real contribution margin
    monthlyVariableCost,
    totalMonthlySales,
    totalMonthlyCost,
    monthlyProfit,
    breakEvenUnits,
    breakEvenRevenue,
    totalMarketingCost,
    fixedMarketingCost, // Add fixed marketing cost
    advertisingTaxAmount,
    totalAdvertisingCost,
    roi,
    paybackPeriodMonths,
    targetProfitUnits,
    targetProfitRevenue,
    marginOfSafety,
    marginOfSafetyPercentage,
    marginOfSafetyRevenue,
    funnelBudget,
    initialInvestment // Return the investment value used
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
