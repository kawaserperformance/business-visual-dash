
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { BusinessParams, calculateBusinessMetrics, CalculationResults } from '@/utils/calculationUtils';
import { BusinessInformation, DEFAULT_BUSINESS_INFO } from "@/types/business-info";
import { useBusinessData } from './BusinessDataProvider';

// تعريف القيم الافتراضية المحسنة
const DEFAULT_PARAMS: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMarginPercent: 30, // تحويل النسب المئوية إلى تنسيق موحد (0-100)
  variableCostPercent: 10, // تحويل النسب المئوية إلى تنسيق موحد (0-100)
  initialInvestment: 200000,
  targetProfit: 50000,
  funnelDistribution: {
    tofu: 40,
    mofu: 30,
    bofu: 30
  },
  marketingCosts: {
    marketingBudget: 120000,
    advertisingCostPercent: 10,
    advertisingTaxRate: 0.15,
    contentProductionCost: 15000,
    influencerCost: 30000,
    marketingTeamCost: 25000,
  }
};

// تعريف سياق الحسابات التجارية
interface BusinessCalculationsContextType {
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  syncParamsWithBusinessInfo: (businessInfo: BusinessInformation | null) => BusinessInformation | null;
  syncBusinessInfoWithParams: (businessInfo: BusinessInformation | null) => BusinessParams;
}

const BusinessCalculationsContext = createContext<BusinessCalculationsContextType | undefined>(undefined);

interface BusinessCalculationsProviderProps {
  children: ReactNode | ((props: any) => ReactNode);
}

export const BusinessCalculationsProvider: React.FC<BusinessCalculationsProviderProps> = ({ children }) => {
  const { businessInfo, setBusinessInfo, isLoading, setIsLoading, initializeDefaultBusinessInfo } = useBusinessData();
  
  const [businessParams, setBusinessParams] = useState<BusinessParams>(DEFAULT_PARAMS);
  const [calculationResults, setCalculationResults] = useState<CalculationResults>(() => calculateBusinessMetrics(DEFAULT_PARAMS));
  const [lastUpdated, setLastUpdated] = useState<number>(Date.now());

  // تحديث النتائج عند تغيير المعلمات
  useEffect(() => {
    const results = calculateBusinessMetrics(businessParams);
    setCalculationResults(results);
  }, [businessParams, lastUpdated]);

  // تحديث معلمات النشاط - تبسيط الدالة وتوحيد التعامل مع النسب المئوية
  const updateBusinessParams = useCallback((params: Partial<BusinessParams>) => {
    setBusinessParams(prevParams => {
      // تحديث معلمات التسويق بشكل خاص
      const updatedMarketingCosts = params.marketingCosts 
        ? { ...prevParams.marketingCosts, ...params.marketingCosts }
        : prevParams.marketingCosts;
      
      // تحديث توزيع القمع التسويقي بشكل خاص
      const updatedFunnelDistribution = params.funnelDistribution 
        ? { ...prevParams.funnelDistribution, ...params.funnelDistribution }
        : prevParams.funnelDistribution;
      
      // دمج المعلمات الجديدة مع السابقة
      const updatedParams = {
        ...prevParams,
        ...params,
        marketingCosts: updatedMarketingCosts,
        funnelDistribution: updatedFunnelDistribution
      };
      
      setLastUpdated(Date.now());
      
      return updatedParams;
    });
  }, []);

  // تزامن المعلمات مع معلومات النشاط - تبسيط وتوحيد تحويل النسب المئوية
  const syncParamsWithBusinessInfo = useCallback((businessInfo: BusinessInformation | null): BusinessInformation | null => {
    if (!businessInfo) return null;
    
    // تحديث معلومات النشاط بناءً على المعلمات الحالية
    return {
      ...businessInfo,
      financialPlan: {
        ...businessInfo.financialPlan,
        monthlyUnits: businessParams.monthlyUnits,
        monthlyFixedCost: businessParams.monthlyFixedCost,
        monthlyVariableCostPercent: businessParams.variableCostPercent, // توحيد المسميات
        initialInvestment: businessParams.initialInvestment,
        marketingBudget: businessParams.marketingCosts.marketingBudget,
        unitPrice: calculationResults.sellingPrice,
        estimatedROI: calculationResults.roi,
        breakEvenPoint: Math.round(calculationResults.breakEvenMonths)
      },
      productsServices: {
        ...businessInfo.productsServices,
        averageUnitCost: businessParams.unitDirectCost,
        averageProfitMargin: businessParams.profitMarginPercent, // توحيد المسميات
        averageSellingPrice: calculationResults.sellingPrice
      },
      marketingStrategy: {
        ...businessInfo.marketingStrategy,
        marketingBudget: businessParams.marketingCosts.marketingBudget,
        advertisingCostPercent: businessParams.marketingCosts.advertisingCostPercent, // توحيد المسميات
        contentProductionCost: businessParams.marketingCosts.contentProductionCost,
        influencerMarketingCost: businessParams.marketingCosts.influencerCost,
        marketingTeamCost: businessParams.marketingCosts.marketingTeamCost,
        funnelDistribution: {
          ...businessInfo.marketingStrategy.funnelDistribution,
          tofu: businessParams.funnelDistribution.tofu,
          mofu: businessParams.funnelDistribution.mofu,
          bofu: businessParams.funnelDistribution.bofu
        }
      }
    };
  }, [businessParams, calculationResults]);

  // تزامن معلومات النشاط مع المعلمات - تبسيط وتوحيد تحويل النسب المئوية
  const syncBusinessInfoWithParams = useCallback((businessInfo: BusinessInformation | null): BusinessParams => {
    if (!businessInfo) {
      return businessParams;
    }

    const { financialPlan, productsServices, marketingStrategy } = businessInfo;
    
    // إنشاء نسخة جديدة من المعلمات بناءً على معلومات النشاط
    const syncedParams: BusinessParams = {
      ...businessParams,
      monthlyUnits: financialPlan.monthlyUnits || businessParams.monthlyUnits,
      monthlyFixedCost: financialPlan.monthlyFixedCost || businessParams.monthlyFixedCost,
      variableCostPercent: financialPlan.monthlyVariableCostPercent || businessParams.variableCostPercent, // توحيد المسميات
      unitDirectCost: productsServices.averageUnitCost || businessParams.unitDirectCost,
      profitMarginPercent: productsServices.averageProfitMargin || businessParams.profitMarginPercent, // توحيد المسميات
      initialInvestment: financialPlan.initialInvestment || businessParams.initialInvestment,
      marketingCosts: {
        marketingBudget: marketingStrategy?.marketingBudget || businessParams.marketingCosts.marketingBudget,
        advertisingCostPercent: marketingStrategy?.advertisingCostPercent || businessParams.marketingCosts.advertisingCostPercent, // توحيد المسميات
        advertisingTaxRate: marketingStrategy?.advertisingTaxRate || businessParams.marketingCosts.advertisingTaxRate,
        contentProductionCost: marketingStrategy?.contentProductionCost || businessParams.marketingCosts.contentProductionCost,
        influencerCost: marketingStrategy?.influencerMarketingCost || businessParams.marketingCosts.influencerCost,
        marketingTeamCost: marketingStrategy?.marketingTeamCost || businessParams.marketingCosts.marketingTeamCost,
      },
      funnelDistribution: {
        tofu: marketingStrategy?.funnelDistribution?.tofu || businessParams.funnelDistribution.tofu,
        mofu: marketingStrategy?.funnelDistribution?.mofu || businessParams.funnelDistribution.mofu,
        bofu: marketingStrategy?.funnelDistribution?.bofu || businessParams.funnelDistribution.bofu
      }
    };
    
    return syncedParams;
  }, [businessParams]);

  const dataProps = {
    businessInfo,
    setBusinessInfo,
    isLoading,
    setIsLoading,
    initializeDefaultBusinessInfo
  };

  return (
    <BusinessCalculationsContext.Provider value={{
      businessParams,
      calculationResults,
      updateBusinessParams,
      syncParamsWithBusinessInfo,
      syncBusinessInfoWithParams
    }}>
      {typeof children === 'function' ? children(dataProps) : children}
    </BusinessCalculationsContext.Provider>
  );
};

// Hook لاستخدام سياق الحسابات التجارية
export const useBusinessCalculations = () => {
  const context = useContext(BusinessCalculationsContext);
  if (context === undefined) {
    throw new Error('useBusinessCalculations must be used within a BusinessCalculationsProvider');
  }
  return context;
};
