
import { useState, useCallback, useMemo } from "react";
import { 
  BusinessParams, 
  CalculationResults,
  calculateBusinessMetrics
} from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";

export const useBusinessCalculations = (
  initialParams: BusinessParams
) => {
  const [businessParams, setBusinessParams] = useState<BusinessParams>(initialParams);

  // Calculate all results based on the current business parameters
  const calculationResults = useMemo<CalculationResults>(() => {
    // Use the calculateBusinessMetrics function to get all our metrics
    return calculateBusinessMetrics(businessParams);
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
