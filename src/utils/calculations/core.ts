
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
    paybackPeriodMonths
  };
}
