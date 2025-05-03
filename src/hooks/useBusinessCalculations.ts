
import { useState, useEffect } from 'react';
import { BusinessParams, CalculationResults, calculateBusinessMetrics } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";

export const useBusinessCalculations = (initialParams: BusinessParams) => {
  const [businessParams, setBusinessParams] = useState<BusinessParams>(initialParams);
  const [calculationResults, setCalculationResults] = useState<CalculationResults>(
    calculateBusinessMetrics(initialParams)
  );

  // Recalculate results whenever business params change
  useEffect(() => {
    const results = calculateBusinessMetrics(businessParams);
    setCalculationResults(results);
  }, [businessParams]);

  const updateBusinessParams = (params: Partial<BusinessParams>) => {
    setBusinessParams(prevParams => ({
      ...prevParams,
      ...params,
      marketingCosts: {
        ...prevParams.marketingCosts,
        ...(params.marketingCosts || {})
      },
      funnelDistribution: {
        ...prevParams.funnelDistribution,
        ...(params.funnelDistribution || {})
      }
    }));
  };

  // Sync business params with business info
  const syncParamsWithBusinessInfo = (businessInfo: BusinessInformation | null) => {
    if (!businessInfo) return;

    // Create updated business info with latest calculation results
    const results = calculateBusinessMetrics(businessParams);
    const updatedInfo = { ...businessInfo };
    
    // Update financial plan data
    updatedInfo.financialPlan = {
      ...updatedInfo.financialPlan,
      monthlyFixedCost: businessParams.monthlyFixedCost,
      monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
      expectedMonthlyUnits: businessParams.monthlyUnits,
      breakEvenTimeframe: Math.ceil(results.breakEvenUnits / businessParams.monthlyUnits),
      initialInvestment: businessParams.initialInvestment || updatedInfo.financialPlan.initialInvestment
    };
    
    // Update marketing strategy data
    updatedInfo.marketingStrategy = {
      ...updatedInfo.marketingStrategy,
      marketingBudget: results.totalMarketingCost,
      advertisingCostPercentage: businessParams.marketingCosts.advertisingCostPercentage,
      contentProductionCost: businessParams.marketingCosts.contentProductionCost,
      influencerMarketingCost: businessParams.marketingCosts.influencerCost,
      marketingTeamCost: businessParams.marketingCosts.marketingTeamCost
    };
    
    // Update product data
    updatedInfo.productsServices = {
      ...updatedInfo.productsServices,
      averageUnitCost: businessParams.unitDirectCost,
      averageSellingPrice: results.sellingPrice,
      averageProfitMargin: businessParams.profitMargin * 100
    };

    return updatedInfo;
  };

  return {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo
  };
};
