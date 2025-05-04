
import { useState, useEffect } from 'react';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { BusinessParams, CalculationResults } from '@/utils/types/business';
import { BusinessInformation } from '@/types/business-info';
import { calculateBusinessMetrics } from '@/utils/calculations/core';

// تعريف توزيع القمع التسويقي الافتراضي
const DEFAULT_FUNNEL_DISTRIBUTION = {
  tofu: 40,
  mofu: 30,
  bofu: 30
};

// تعريف معلمات النشاط الافتراضية
const DEFAULT_BUSINESS_PARAMS: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMarginPercent: 30, // توحيد تنسيق النسب المئوية (0-100)
  variableCostPercent: 10, // توحيد تنسيق النسب المئوية (0-100)
  initialInvestment: 500000,
  marketingCosts: {
    marketingBudget: 120000,
    advertisingCostPercent: 10,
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

  // تحديث الحسابات عند تغيير المعلمات
  useEffect(() => {
    setResults(calculateBusinessMetrics(params));
  }, [params]);

  // مزامنة مع معلومات النشاط عند تغييرها
  useEffect(() => {
    if (businessInfo) {
      syncWithBusinessInfo(businessInfo);
    }
  }, [businessInfo]);

  // مزامنة المعلمات مع معلومات النشاط
  const syncWithBusinessInfo = (info: BusinessInformation) => {
    const { financialPlan, productsServices, marketingStrategy } = info;

    // تحويل معلومات النشاط إلى معلمات الحساب
    const updatedParams: BusinessParams = {
      ...params,
      monthlyUnits: financialPlan.monthlyUnits || params.monthlyUnits,
      unitDirectCost: productsServices.averageUnitCost || params.unitDirectCost,
      monthlyFixedCost: financialPlan.monthlyFixedCost || params.monthlyFixedCost,
      profitMarginPercent: productsServices.averageProfitMargin || 30, // توحيد تنسيق النسب المئوية
      variableCostPercent: financialPlan.monthlyVariableCostPercent || 10, // توحيد تنسيق النسب المئوية والمسميات
      initialInvestment: financialPlan.initialInvestment || params.initialInvestment,
      targetProfit: params.targetProfit,
      marketingCosts: {
        marketingBudget: marketingStrategy?.marketingBudget || 120000,
        advertisingCostPercent: marketingStrategy?.advertisingCostPercent || 10, // توحيد المسميات
        advertisingTaxRate: marketingStrategy?.advertisingTaxRate || 0.15,
        contentProductionCost: marketingStrategy?.contentProductionCost || 15000,
        influencerCost: marketingStrategy?.influencerMarketingCost || 30000,
        marketingTeamCost: marketingStrategy?.marketingTeamCost || 25000
      },
      // مطابقة توزيع القمع التسويقي بشكل صحيح
      funnelDistribution: {
        tofu: marketingStrategy?.funnelDistribution?.tofu || 40,
        mofu: marketingStrategy?.funnelDistribution?.mofu || 30,
        bofu: marketingStrategy?.funnelDistribution?.bofu || 30
      }
    };

    setParams(updatedParams);
  };

  // تحديث معلمات النشاط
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
