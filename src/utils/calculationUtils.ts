
/**
 * Business calculation utilities
 */

// Main business parameters
export interface BusinessParams {
  monthlyUnits: number;
  unitDirectCost: number;
  monthlyFixedCost: number;
  profitMargin: number;
  variableCostMargin: number;
  marketingCosts: MarketingCosts;
}

// Marketing costs parameters
export interface MarketingCosts {
  advertisingCostPercentage: number; // New field for percentage of sales
  advertisingTaxRate: number;
  contentProductionCost: number;
  influencerCost: number;
  marketingTeamCost: number;
}

// Results of calculations
export interface CalculationResults {
  unitCostWithVariableMargin: number;
  sellingPrice: number;
  monthlyVariableCost: number;
  totalMonthlySales: number;
  totalMonthlyCost: number;
  monthlyProfit: number;
  breakEvenUnits: number;
  breakEvenRevenue: number;
  totalMarketingCost: number;
  advertisingTaxAmount: number;
  totalAdvertisingCost: number;
  roi: number; // Return on Investment
  paybackPeriodMonths: number; // Payback period in months
}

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

/**
 * Generate sensitivity analysis scenarios
 */
export function generateSensitivityScenarios(params: BusinessParams): any[] {
  const baseResults = calculateBusinessMetrics(params);
  const scenarios = [
    { name: "الحالة الأساسية", unitChange: 0, priceChange: 0, fixedCostChange: 0 },
    { name: "زيادة الإنتاج 20%", unitChange: 20, priceChange: 0, fixedCostChange: 0 },
    { name: "خفض الإنتاج 20%", unitChange: -20, priceChange: 0, fixedCostChange: 0 },
    { name: "زيادة السعر 10%", unitChange: 0, priceChange: 10, fixedCostChange: 0 },
    { name: "خفض السعر 10%", unitChange: 0, priceChange: -10, fixedCostChange: 0 },
    { name: "زيادة التكاليف الثابتة 15%", unitChange: 0, priceChange: 0, fixedCostChange: 15 },
    { name: "خفض التكاليف الثابتة 15%", unitChange: 0, priceChange: 0, fixedCostChange: -15 },
    { name: "سيناريو متفائل", unitChange: 20, priceChange: 10, fixedCostChange: -10 },
    { name: "سيناريو متشائم", unitChange: -15, priceChange: -5, fixedCostChange: 10 }
  ];
  
  return scenarios.map(scenario => {
    // Create modified parameters
    const modifiedParams = { ...params };
    
    // Apply unit change
    modifiedParams.monthlyUnits = params.monthlyUnits * (1 + scenario.unitChange / 100);
    
    // Apply price change (affects profit margin)
    const currentPrice = params.unitDirectCost * (1 + params.profitMargin);
    const newPrice = currentPrice * (1 + scenario.priceChange / 100);
    modifiedParams.profitMargin = (newPrice / params.unitDirectCost) - 1;
    
    // Apply fixed cost change
    modifiedParams.monthlyFixedCost = params.monthlyFixedCost * (1 + scenario.fixedCostChange / 100);
    
    // Calculate results with modified parameters
    const results = calculateBusinessMetrics(modifiedParams);
    
    return {
      ...scenario,
      breakEvenUnits: results.breakEvenUnits,
      profit: results.monthlyProfit,
      roi: results.roi
    };
  });
}

/**
 * Format currency values
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('ar-SA', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}
