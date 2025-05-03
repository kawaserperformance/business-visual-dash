
import React, { createContext, useContext, useState, ReactNode, useCallback, useMemo, useEffect } from 'react';
import { BusinessParams, CalculationResults, calculateBusinessMetrics } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";
import { defaultBusinessParams } from './types';
import { useBusinessData } from './BusinessDataProvider';

interface BusinessCalculationsContextType {
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  syncParamsWithBusinessInfo: (businessInfo: BusinessInformation) => BusinessInformation | null;
  syncBusinessInfoWithParams: (businessInfo: BusinessInformation | null) => BusinessParams;
}

const BusinessCalculationsContext = createContext<BusinessCalculationsContextType | undefined>(undefined);

export const BusinessCalculationsProvider = ({ children }: { children: ReactNode }) => {
  const { businessInfo, updateBusinessInfo } = useBusinessData();
  const [businessParams, setBusinessParams] = useState<BusinessParams>(defaultBusinessParams);

  // Calculate all metrics based on current parameters
  const calculationResults = useMemo<CalculationResults>(() => {
    return calculateBusinessMetrics(businessParams);
  }, [businessParams]);

  // Update business parameters
  const updateBusinessParams = useCallback((newParams: Partial<BusinessParams>) => {
    setBusinessParams(prevParams => ({
      ...prevParams,
      ...newParams,
    }));
  }, []);

  // Sync business info with params
  const syncParamsWithBusinessInfo = useCallback((updatedInfo: BusinessInformation | null): BusinessInformation | null => {
    if (!updatedInfo) return null;
    
    // Create a copy of the business info
    const updated: BusinessInformation = { ...updatedInfo };
    
    // Update financial plan with latest parameters
    updated.financialPlan = {
      ...updated.financialPlan,
      monthlyFixedCost: businessParams.monthlyFixedCost,
      monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
      expectedMonthlyUnits: businessParams.monthlyUnits,
      initialInvestment: businessParams.initialInvestment || updated.financialPlan.initialInvestment,
    };
    
    // Update products and services info
    updated.productsServices = {
      ...updated.productsServices,
      averageUnitCost: businessParams.unitDirectCost,
      averageSellingPrice: calculationResults.sellingPrice,
      averageProfitMargin: businessParams.profitMargin * 100,
    };
    
    // Update marketing strategy
    updated.marketingStrategy = {
      ...updated.marketingStrategy,
      // Map marketing costs fields with consistent naming
      advertisingCostPercentage: businessParams.marketingCosts.advertisingCostPercentage,
      advertisingTaxRate: businessParams.marketingCosts.advertisingTaxRate,
      contentProductionCost: businessParams.marketingCosts.contentProductionCost,
      influencerMarketingCost: businessParams.marketingCosts.influencerCost,
      marketingTeamCost: businessParams.marketingCosts.marketingTeamCost,
      // Sync the funnel distribution
      funnelDistribution: businessParams.funnelDistribution,
    };
    
    return updated;
  }, [businessParams, calculationResults]);

  // Sync params with business info (reverse direction)
  const syncBusinessInfoWithParams = useCallback((businessInfo: BusinessInformation | null): BusinessParams => {
    const currentParams = { ...businessParams };
    
    if (businessInfo) {
      // Map financial plan data to params
      currentParams.monthlyFixedCost = businessInfo.financialPlan.monthlyFixedCost || currentParams.monthlyFixedCost;
      currentParams.monthlyUnits = businessInfo.financialPlan.expectedMonthlyUnits || currentParams.monthlyUnits;
      currentParams.variableCostMargin = businessInfo.financialPlan.monthlyVariableCostMargin / 100 || currentParams.variableCostMargin;
      currentParams.initialInvestment = businessInfo.financialPlan.initialInvestment || currentParams.initialInvestment;
      
      // Map products data
      currentParams.unitDirectCost = businessInfo.productsServices.averageUnitCost || currentParams.unitDirectCost;
      currentParams.profitMargin = businessInfo.productsServices.averageProfitMargin / 100 || currentParams.profitMargin;
      
      // Map marketing data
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

  // Sync when business info changes
  useEffect(() => {
    if (businessInfo) {
      const updatedParams = syncBusinessInfoWithParams(businessInfo);
      updateBusinessParams(updatedParams);
    }
  }, [businessInfo, syncBusinessInfoWithParams, updateBusinessParams]);

  return (
    <BusinessCalculationsContext.Provider
      value={{
        businessParams,
        calculationResults,
        updateBusinessParams,
        syncParamsWithBusinessInfo,
        syncBusinessInfoWithParams
      }}
    >
      {children}
    </BusinessCalculationsContext.Provider>
  );
};

export const useBusinessCalculations = () => {
  const context = useContext(BusinessCalculationsContext);
  
  if (context === undefined) {
    throw new Error("useBusinessCalculations must be used within a BusinessCalculationsProvider");
  }
  
  return context;
};
