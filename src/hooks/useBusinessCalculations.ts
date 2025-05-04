
import { useState, useEffect } from 'react';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { 
  BusinessParams, 
  CalculationResults
} from '@/utils/types/business';
import { BusinessInformation } from '@/types/business-info';
import { calculateBusinessMetrics } from '@/utils/calculations/core';

// Define default funnel distribution
const DEFAULT_FUNNEL_DISTRIBUTION = {
  tofu: 40,
  mofu: 30,
  bofu: 30
};

// Define default business parameters
const DEFAULT_BUSINESS_PARAMS: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMargin: 0.3,
  variableCostMargin: 0.1,
  marketingCosts: {
    advertisingCostPercentage: 10,
    advertisingTaxRate: 0.15,
    contentProductionCost: 15000,
    influencerCost: 30000,
    marketingTeamCost: 25000
  },
  funnelDistribution: DEFAULT_FUNNEL_DISTRIBUTION
};

/**
 * Custom hook for business calculations and metrics
 */
export const useBusinessCalculations = () => {
  const [params, setParams] = useState<BusinessParams>(DEFAULT_BUSINESS_PARAMS);
  const [results, setResults] = useState<CalculationResults>(() => calculateBusinessMetrics(DEFAULT_BUSINESS_PARAMS));
  const { businessInfo } = useBusinessContext();

  // Update calculations when parameters change
  useEffect(() => {
    setResults(calculateBusinessMetrics(params));
  }, [params]);

  // Sync with business info when it changes
  useEffect(() => {
    if (businessInfo) {
      syncWithBusinessInfo(businessInfo);
    }
  }, [businessInfo]);

  // Sync parameters with business info
  const syncWithBusinessInfo = (info: BusinessInformation) => {
    const { financialPlan, productsServices, marketingStrategy } = info;

    // Map business info to calculation parameters
    const updatedParams: BusinessParams = {
      ...params,
      monthlyUnits: financialPlan.expectedMonthlyUnits || params.monthlyUnits,
      unitDirectCost: productsServices.averageUnitCost || params.unitDirectCost,
      monthlyFixedCost: financialPlan.monthlyFixedCost || params.monthlyFixedCost,
      profitMargin: (productsServices.averageProfitMargin || 30) / 100,
      variableCostMargin: (financialPlan.monthlyVariableCostMargin || 10) / 100,
      initialInvestment: financialPlan.initialInvestment || params.initialInvestment,
      targetProfit: params.targetProfit,
      marketingCosts: {
        advertisingCostPercentage: marketingStrategy?.advertisingCostPercentage || 10,
        advertisingTaxRate: marketingStrategy?.advertisingTaxRate || 0.15,
        contentProductionCost: marketingStrategy?.contentProductionCost || 15000,
        influencerCost: marketingStrategy?.influencerMarketingCost || 30000,
        marketingTeamCost: marketingStrategy?.marketingTeamCost || 25000
      },
      // Map funnel distribution correctly - only use the properties that match our type
      funnelDistribution: {
        tofu: marketingStrategy?.funnelDistribution?.tofu || 40,
        mofu: marketingStrategy?.funnelDistribution?.mofu || 30,
        bofu: marketingStrategy?.funnelDistribution?.bofu || 30
      }
    };

    setParams(updatedParams);
  };

  // Update business parameters
  const updateParams = (newParams: Partial<BusinessParams>) => {
    setParams(prev => ({
      ...prev,
      ...newParams,
      marketingCosts: {
        ...prev.marketingCosts,
        ...(newParams.marketingCosts || {})
      },
      funnelDistribution: {
        ...prev.funnelDistribution,
        ...(newParams.funnelDistribution || {})
      }
    }));
  };

  return {
    params,
    results,
    updateParams,
    resetToDefaults: () => setParams(DEFAULT_BUSINESS_PARAMS),
    calculateMetrics: calculateBusinessMetrics
  };
};
