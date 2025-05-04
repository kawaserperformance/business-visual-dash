
/**
 * Core business calculation functions
 */
import {
  BusinessParams,
  CalculationResults,
  FunnelDistribution,
  FunnelBudget
} from '../types/business';

/**
 * Calculate business metrics based on provided parameters
 */
export const calculateBusinessMetrics = (params: BusinessParams): CalculationResults => {
  const {
    monthlyUnits,
    unitDirectCost,
    monthlyFixedCost,
    profitMargin,
    variableCostMargin,
    marketingCosts,
    initialInvestment
  } = params;

  // Calculate unit cost with variable margin
  const unitCostWithVariableMargin = unitDirectCost * (1 + variableCostMargin);

  // Calculate selling price
  const sellingPrice = unitDirectCost / (1 - profitMargin);

  // Calculate contribution margin per unit
  const contributionMarginPerUnit = sellingPrice - unitCostWithVariableMargin;

  // Calculate monthly variable cost
  const monthlyVariableCost = unitCostWithVariableMargin * monthlyUnits;

  // Calculate total monthly sales
  const totalMonthlySales = sellingPrice * monthlyUnits;

  // Calculate total monthly cost
  const totalMonthlyCost = monthlyFixedCost + monthlyVariableCost;

  // Calculate monthly profit
  const monthlyProfit = totalMonthlySales - totalMonthlyCost;

  // Calculate break even units
  const breakEvenUnits = monthlyFixedCost / contributionMarginPerUnit;

  // Calculate break even revenue
  const breakEvenRevenue = breakEvenUnits * sellingPrice;

  // Calculate marketing costs
  const advertisingCost = (marketingCosts.advertisingCostPercentage / 100) * totalMonthlySales;
  const advertisingTaxAmount = advertisingCost * marketingCosts.advertisingTaxRate;
  const totalAdvertisingCost = advertisingCost + advertisingTaxAmount;
  
  const fixedMarketingCost = 
    marketingCosts.contentProductionCost +
    marketingCosts.influencerCost +
    marketingCosts.marketingTeamCost;
  
  const totalMarketingCost = totalAdvertisingCost + fixedMarketingCost;

  // Calculate ROI and payback period if initialInvestment exists
  let roi = 0;
  let paybackPeriodMonths = 0;
  
  if (initialInvestment && initialInvestment > 0) {
    // ROI = Annual profit / Initial investment
    roi = (monthlyProfit * 12) / initialInvestment;
    
    // Payback period in months = Initial investment / Monthly profit
    paybackPeriodMonths = monthlyProfit > 0 ? initialInvestment / monthlyProfit : 0;
  }

  // Calculate target profit metrics if target profit is provided
  let targetProfitUnits, targetProfitRevenue;
  
  if (params.targetProfit) {
    targetProfitUnits = calculateTargetProfitUnits(params.targetProfit, monthlyFixedCost, contributionMarginPerUnit);
    targetProfitRevenue = targetProfitUnits * sellingPrice;
  }

  // Calculate margin of safety
  const marginOfSafety = monthlyUnits - breakEvenUnits;
  const marginOfSafetyPercentage = (marginOfSafety / monthlyUnits) * 100;
  const marginOfSafetyRevenue = marginOfSafety * sellingPrice;

  // Calculate funnel budget distribution if funnel distribution exists
  const funnelBudget = calculateFunnelBudget(params.funnelDistribution, totalMarketingCost);

  return {
    unitCostWithVariableMargin,
    sellingPrice,
    contributionMarginPerUnit,
    monthlyVariableCost,
    totalMonthlySales,
    totalMonthlyCost,
    monthlyProfit,
    breakEvenUnits,
    breakEvenRevenue,
    totalMarketingCost,
    fixedMarketingCost,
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
    initialInvestment
  };
};

/**
 * Calculate the number of units needed to reach a target profit
 */
export const calculateTargetProfitUnits = (
  targetProfit: number,
  monthlyFixedCost: number,
  contributionMarginPerUnit: number
): number => {
  // Target profit units = (Fixed cost + Target profit) / Contribution margin per unit
  return (monthlyFixedCost + targetProfit) / contributionMarginPerUnit;
};

/**
 * Calculate the margin of safety
 */
export const calculateMarginOfSafety = (
  currentUnits: number,
  breakEvenUnits: number
): { units: number; percentage: number } => {
  const units = currentUnits - breakEvenUnits;
  const percentage = (units / currentUnits) * 100;
  
  return { units, percentage };
};

/**
 * Calculate funnel budget distribution
 */
export const calculateFunnelBudget = (
  funnelDistribution: FunnelDistribution,
  totalBudget: number
): FunnelBudget => {
  // Ensure percentages total to 100%
  const { tofu, mofu, bofu } = funnelDistribution;
  const total = tofu + mofu + bofu;
  
  // Normalize if not 100%
  const normalizedTofu = total !== 100 ? (tofu / total) * 100 : tofu;
  const normalizedMofu = total !== 100 ? (mofu / total) * 100 : mofu;
  const normalizedBofu = total !== 100 ? (bofu / total) * 100 : bofu;
  
  return {
    tofu: (normalizedTofu / 100) * totalBudget,
    mofu: (normalizedMofu / 100) * totalBudget,
    bofu: (normalizedBofu / 100) * totalBudget
  };
};
