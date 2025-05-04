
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
  // استخراج القيم من المعلمات - Extract values from parameters
  const {
    monthlyUnits,
    unitDirectCost,
    monthlyFixedCost,
    profitMarginPercent,
    variableCostPercent,
    marketingCosts,
    initialInvestment
  } = params;

  // تحويل النسب المئوية إلى عشرية - Convert percentages to decimal
  const profitMargin = profitMarginPercent / 100;
  const variableCost = variableCostPercent / 100;
  const advertisingCostPercent = marketingCosts.advertisingCostPercent / 100;

  // حساب تكلفة الوحدة مع هامش التكلفة المتغيرة - Calculate unit cost with variable margin
  const unitCostWithVariable = unitDirectCost * (1 + variableCost);

  // حساب سعر البيع - Calculate selling price
  const sellingPrice = unitDirectCost / (1 - profitMargin);

  // حساب هامش المساهمة للوحدة - Calculate contribution margin per unit
  const contributionMargin = sellingPrice - unitCostWithVariable;

  // حساب التكلفة المتغيرة الشهرية - Calculate monthly variable cost
  const monthlyVariableCost = unitCostWithVariable * monthlyUnits;

  // حساب إجمالي المبيعات الشهرية - Calculate total monthly sales
  const totalMonthlySales = sellingPrice * monthlyUnits;

  // حساب تكاليف التسويق المتغيرة - Calculate variable marketing costs
  const variableMarketingCost = advertisingCostPercent * totalMonthlySales;
  const advertisingTaxAmount = variableMarketingCost * marketingCosts.advertisingTaxRate;
  const totalVariableMarketingCost = variableMarketingCost + advertisingTaxAmount;
  
  // حساب تكاليف التسويق الثابتة - Calculate fixed marketing costs
  const fixedMarketingCost = 
    marketingCosts.contentProductionCost +
    marketingCosts.influencerCost +
    marketingCosts.marketingTeamCost;
  
  // حساب إجمالي تكاليف التسويق - Calculate total marketing costs
  const totalMarketingCost = totalVariableMarketingCost + fixedMarketingCost;

  // حساب إجمالي التكاليف الشهرية - Calculate total monthly costs
  const totalMonthlyCost = monthlyFixedCost + monthlyVariableCost + totalMarketingCost;

  // حساب الربح الشهري - Calculate monthly profit
  const monthlyProfit = totalMonthlySales - totalMonthlyCost;

  // حساب نقطة التعادل بالوحدات - Calculate break even units
  const breakEvenUnits = monthlyFixedCost / contributionMargin;

  // حساب نقطة التعادل بالإيرادات - Calculate break even revenue
  const breakEvenRevenue = breakEvenUnits * sellingPrice;
  
  // حساب نقطة التعادل بالأشهر - Calculate break even months
  let breakEvenMonths = 0;
  if (monthlyProfit > 0 && initialInvestment > 0) {
    breakEvenMonths = initialInvestment / monthlyProfit;
  }

  // حساب العائد على الاستثمار - Calculate ROI
  let roi = 0;
  let paybackPeriodMonths = 0;
  
  if (initialInvestment && initialInvestment > 0) {
    // ROI = (الربح السنوي / الاستثمار الأولي) * 100
    roi = ((monthlyProfit * 12) / initialInvestment) * 100;
    
    // فترة استرداد الاستثمار بالأشهر = الاستثمار الأولي / الربح الشهري
    paybackPeriodMonths = monthlyProfit > 0 ? initialInvestment / monthlyProfit : 0;
  }

  // حساب وحدات وإيرادات الربح المستهدف - Calculate target profit units and revenue
  let targetProfitUnits, targetProfitRevenue;
  
  if (params.targetProfit) {
    targetProfitUnits = calculateTargetProfitUnits(params.targetProfit, monthlyFixedCost, contributionMargin);
    targetProfitRevenue = targetProfitUnits * sellingPrice;
  }

  // حساب هامش الأمان - Calculate margin of safety
  const marginOfSafety = monthlyUnits - breakEvenUnits;
  const marginOfSafetyPercent = (marginOfSafety / monthlyUnits) * 100;
  const marginOfSafetyRevenue = marginOfSafety * sellingPrice;

  // حساب توزيع ميزانية القمع التسويقي - Calculate marketing funnel budget distribution
  const funnelBudget = calculateFunnelBudget(params.funnelDistribution, totalMarketingCost);

  // إرجاع جميع النتائج - Return all results
  return {
    unitCostWithVariable,
    sellingPrice,
    contributionMargin,
    monthlyVariableCost,
    totalMonthlySales,
    totalMonthlyCost,
    monthlyProfit,
    breakEvenUnits,
    breakEvenRevenue,
    breakEvenMonths,
    totalMarketingCost,
    fixedMarketingCost,
    variableMarketingCost: totalVariableMarketingCost,
    advertisingTaxAmount,
    roi,
    paybackPeriodMonths,
    targetProfitUnits,
    targetProfitRevenue,
    marginOfSafety,
    marginOfSafetyPercent,
    marginOfSafetyRevenue,
    funnelBudget
  };
};

/**
 * Calculate the number of units needed to reach a target profit
 */
export const calculateTargetProfitUnits = (
  targetProfit: number,
  monthlyFixedCost: number,
  contributionMargin: number
): number => {
  // وحدات الربح المستهدف = (التكلفة الثابتة + الربح المستهدف) / هامش المساهمة للوحدة
  return (monthlyFixedCost + targetProfit) / contributionMargin;
};

/**
 * Calculate funnel budget distribution
 */
export const calculateFunnelBudget = (
  funnelDistribution: FunnelDistribution,
  totalBudget: number
): FunnelBudget => {
  // ضمان أن مجموع النسب المئوية يساوي 100%
  const { tofu, mofu, bofu } = funnelDistribution;
  const total = tofu + mofu + bofu;
  
  // تطبيع النسب إذا لم تكن تساوي 100%
  const normalizedTofu = total !== 100 ? (tofu / total) * 100 : tofu;
  const normalizedMofu = total !== 100 ? (mofu / total) * 100 : mofu;
  const normalizedBofu = total !== 100 ? (bofu / total) * 100 : bofu;
  
  // حساب ميزانية كل مستوى من مستويات القمع التسويقي
  return {
    tofu: (normalizedTofu / 100) * totalBudget,
    mofu: (normalizedMofu / 100) * totalBudget,
    bofu: (normalizedBofu / 100) * totalBudget
  };
};
