
import { useState, useCallback, useMemo } from "react";
import { 
  BusinessParams, 
  CalculationResults,
  calculateBreakEvenPoint,
  calculateProfitsAndCosts,
  calculateTargetProfit,
  calculateMarketingCosts
} from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";

export const useBusinessCalculations = (
  initialParams: BusinessParams
) => {
  const [businessParams, setBusinessParams] = useState<BusinessParams>(initialParams);

  // Calculate all results based on the current business parameters
  const calculationResults = useMemo<CalculationResults>(() => {
    // First, calculate the unit variable cost with variable margin
    const unitCostWithVariableMargin = businessParams.unitDirectCost * (1 + businessParams.variableCostMargin);
    
    // Calculate selling price based on unit cost and profit margin
    const sellingPrice = unitCostWithVariableMargin / (1 - businessParams.profitMargin);
    
    // Calculate contribution margin per unit
    const contributionMarginPerUnit = sellingPrice - unitCostWithVariableMargin;
    
    // Calculate total marketing costs
    const marketingResults = calculateMarketingCosts(businessParams, sellingPrice);
    
    // Calculate monthly variable cost
    const monthlyVariableCost = unitCostWithVariableMargin * businessParams.monthlyUnits;
    
    // Calculate total monthly sales revenue
    const totalMonthlySales = sellingPrice * businessParams.monthlyUnits;
    
    // Calculate break-even point
    const breakEvenResults = calculateBreakEvenPoint(
      businessParams.monthlyFixedCost + marketingResults.fixedMarketingCost,
      contributionMarginPerUnit,
      sellingPrice
    );
    
    // Calculate profits and costs
    const profitResults = calculateProfitsAndCosts(
      totalMonthlySales,
      businessParams.monthlyFixedCost,
      monthlyVariableCost,
      marketingResults.totalMarketingCost
    );
    
    // Calculate target profit units if target profit is set
    const targetProfitResults = calculateTargetProfit(
      businessParams.targetProfit,
      contributionMarginPerUnit,
      businessParams.monthlyFixedCost + marketingResults.fixedMarketingCost,
      sellingPrice
    );
    
    // ROI calculation
    const initialInvestment = businessParams.initialInvestment || profitResults.totalMonthlyCost * 3; // Default to 3 months of costs
    const roi = profitResults.monthlyProfit * 12 / initialInvestment;
    const paybackPeriodMonths = profitResults.monthlyProfit > 0 ? initialInvestment / profitResults.monthlyProfit : 0;
    
    // Combine all calculation results
    return {
      unitCostWithVariableMargin,
      sellingPrice,
      contributionMarginPerUnit,
      monthlyVariableCost,
      totalMonthlySales,
      totalMonthlyCost: profitResults.totalMonthlyCost,
      monthlyProfit: profitResults.monthlyProfit,
      breakEvenUnits: breakEvenResults.breakEvenUnits,
      breakEvenRevenue: breakEvenResults.breakEvenRevenue,
      totalMarketingCost: marketingResults.totalMarketingCost,
      fixedMarketingCost: marketingResults.fixedMarketingCost,
      advertisingTaxAmount: marketingResults.advertisingTaxAmount,
      totalAdvertisingCost: marketingResults.totalAdvertisingCost,
      roi,
      paybackPeriodMonths,
      targetProfitUnits: targetProfitResults?.targetProfitUnits,
      targetProfitRevenue: targetProfitResults?.targetProfitRevenue,
      marginOfSafety: businessParams.monthlyUnits - breakEvenResults.breakEvenUnits,
      marginOfSafetyPercentage: ((businessParams.monthlyUnits - breakEvenResults.breakEvenUnits) / businessParams.monthlyUnits) * 100,
      marginOfSafetyRevenue: (businessParams.monthlyUnits - breakEvenResults.breakEvenUnits) * sellingPrice,
      initialInvestment
    };
  }, [businessParams]);

  // Update business parameters
  const updateBusinessParams = useCallback((newParams: Partial<BusinessParams>) => {
    setBusinessParams(prevParams => ({
      ...prevParams,
      ...newParams,
    }));
  }, []);

  // Sync business parameters with business info
  const syncParamsWithBusinessInfo = useCallback((businessInfo: BusinessInformation | null): BusinessInformation | null => {
    if (!businessInfo) return null;
    
    // Get the current parameters
    const params = businessParams;
    
    // Create a copy of the business info
    const updatedInfo: BusinessInformation = { ...businessInfo };
    
    // Update the financial plan with the latest parameters
    updatedInfo.financialPlan = {
      ...updatedInfo.financialPlan,
      monthlyFixedCost: params.monthlyFixedCost,
      monthlyVariableCostMargin: params.variableCostMargin * 100,
      expectedMonthlyUnits: params.monthlyUnits,
      initialInvestment: params.initialInvestment || updatedInfo.financialPlan.initialInvestment,
    };
    
    // Update products and services info
    updatedInfo.productsServices = {
      ...updatedInfo.productsServices,
      averageUnitCost: params.unitDirectCost,
      averageSellingPrice: calculationResults.sellingPrice,
      averageProfitMargin: params.profitMargin * 100,
    };
    
    // Update marketing strategy
    updatedInfo.marketingStrategy = {
      ...updatedInfo.marketingStrategy,
      advertisingCostPercentage: params.marketingCosts.advertisingCostPercentage,
      contentProductionCost: params.marketingCosts.contentProductionCost,
      influencerMarketingCost: params.marketingCosts.influencerCost,
      marketingTeamCost: params.marketingCosts.marketingTeamCost,
    };
    
    return updatedInfo;
  }, [businessParams, calculationResults]);

  return {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo
  };
};
