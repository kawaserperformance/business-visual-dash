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

  // Enhanced sync function with improved handling of data structures and field mappings
  const syncParamsWithBusinessInfo = useCallback((businessInfo: BusinessInformation | null): BusinessInformation | null => {
    if (!businessInfo) return null;
    
    // Get the current parameters
    const params = businessParams;
    
    // Create a copy of the business info to avoid mutation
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
    
    // Update marketing strategy with enhanced field mapping
    updatedInfo.marketingStrategy = {
      ...updatedInfo.marketingStrategy,
      // Map marketing costs fields with consistent naming
      advertisingCostPercentage: params.marketingCosts.advertisingCostPercentage,
      advertisingTaxRate: params.marketingCosts.advertisingTaxRate,
      contentProductionCost: params.marketingCosts.contentProductionCost,
      influencerMarketingCost: params.marketingCosts.influencerCost,
      marketingTeamCost: params.marketingCosts.marketingTeamCost,
      // Sync the funnel distribution
      funnelDistribution: params.funnelDistribution,
    };
    
    return updatedInfo;
  }, [businessParams, calculationResults]);

  // Also implement the reverse sync function to ensure two-way data consistency
  const syncBusinessInfoWithParams = useCallback((businessInfo: BusinessInformation | null): BusinessParams => {
    const currentParams = { ...businessParams };
    
    if (businessInfo) {
      // Map financial plan data to params
      currentParams.monthlyFixedCost = businessInfo.financialPlan.monthlyFixedCost || currentParams.monthlyFixedCost;
      currentParams.monthlyUnits = businessInfo.financialPlan.expectedMonthlyUnits || currentParams.monthlyUnits;
      currentParams.variableCostMargin = businessInfo.financialPlan.monthlyVariableCostMargin / 100 || currentParams.variableCostMargin;
      currentParams.initialInvestment = businessInfo.financialPlan.initialInvestment || currentParams.initialInvestment;
      
      // Map products/services data
      currentParams.unitDirectCost = businessInfo.productsServices.averageUnitCost || currentParams.unitDirectCost;
      currentParams.profitMargin = businessInfo.productsServices.averageProfitMargin / 100 || currentParams.profitMargin;
      
      // Map marketing strategy data to marketing costs
      currentParams.marketingCosts = {
        ...currentParams.marketingCosts,
        advertisingCostPercentage: businessInfo.marketingStrategy.advertisingCostPercentage || currentParams.marketingCosts.advertisingCostPercentage,
        advertisingTaxRate: businessInfo.marketingStrategy.advertisingTaxRate || currentParams.marketingCosts.advertisingTaxRate,
        contentProductionCost: businessInfo.marketingStrategy.contentProductionCost || currentParams.marketingCosts.contentProductionCost,
        influencerCost: businessInfo.marketingStrategy.influencerMarketingCost || currentParams.marketingCosts.influencerCost,
        marketingTeamCost: businessInfo.marketingStrategy.marketingTeamCost || currentParams.marketingCosts.marketingTeamCost,
      };
      
      // Sync funnel distribution if available
      if (businessInfo.marketingStrategy.funnelDistribution) {
        currentParams.funnelDistribution = businessInfo.marketingStrategy.funnelDistribution;
      }
    }
    
    return currentParams;
  }, [businessParams]);

  return {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo,
    syncBusinessInfoWithParams
  };
};
