
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { BusinessParams, calculateBusinessMetrics, CalculationResults } from '@/utils/calculationUtils';
import { BusinessInformation, DEFAULT_BUSINESS_INFO } from "@/types/business-info";
import { useBusinessData } from './BusinessDataProvider';

// تعريف القيم الافتراضية
const DEFAULT_PARAMS: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMargin: 0.3,
  variableCostMargin: 0.1,
  initialInvestment: 200000,
  targetProfit: 50000,
  funnelDistribution: {
    tofu: 40,
    mofu: 30,
    bofu: 30
  },
  marketingCosts: {
    advertisingCostPercentage: 10,
    advertisingTaxRate: 0.14,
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
  }, [businessParams, lastUpdated]); // استخدم lastUpdated بدلاً من الاعتماد المباشر على businessParams فقط

  // تحديث معلمات النشاط
  const updateBusinessParams = useCallback((params: Partial<BusinessParams>) => {
    setBusinessParams(prevParams => {
      // تحديث معلمات التسويق بشكل خاص
      if (params.marketingCosts) {
        params.marketingCosts = {
          ...prevParams.marketingCosts,
          ...params.marketingCosts
        };
      }
      
      // دمج المعلمات الجديدة مع السابقة
      const updatedParams = {
        ...prevParams,
        ...params
      };
      
      // تسجيل التغيير
      console.log("Updated business params:", updatedParams);
      
      // تحديث الوقت الأخير للتغيير
      setLastUpdated(Date.now());
      
      return updatedParams;
    });
  }, []);

  // تزامن المعلمات مع معلومات النشاط
  const syncParamsWithBusinessInfo = useCallback((businessInfo: BusinessInformation | null): BusinessInformation | null => {
    if (!businessInfo) return null;
    
    // تحديث معلومات النشاط بناءً على المعلمات الحالية
    return {
      ...businessInfo,
      financialPlan: {
        ...businessInfo.financialPlan,
        expectedMonthlyUnits: businessParams.monthlyUnits,
        monthlyFixedCost: businessParams.monthlyFixedCost,
        monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
        initialInvestment: businessParams.initialInvestment,
      },
      productsServices: {
        ...businessInfo.productsServices,
        averageUnitCost: businessParams.unitDirectCost,
        averageProfitMargin: businessParams.profitMargin * 100,
      },
      marketingStrategy: {
        ...businessInfo.marketingStrategy,
        advertisingCostPercentage: businessParams.marketingCosts.advertisingCostPercentage,
        contentProductionCost: businessParams.marketingCosts.contentProductionCost,
        influencerMarketingCost: businessParams.marketingCosts.influencerCost,
        marketingTeamCost: businessParams.marketingCosts.marketingTeamCost,
      }
    };
  }, [businessParams]);

  // تزامن معلومات النشاط مع المعلمات
  const syncBusinessInfoWithParams = useCallback((businessInfo: BusinessInformation | null): BusinessParams => {
    if (!businessInfo) {
      return businessParams;
    }

    const { financialPlan, productsServices, marketingStrategy } = businessInfo;
    
    // إنشاء نسخة جديدة من المعلمات بناءً على معلومات النشاط
    const syncedParams: BusinessParams = {
      ...businessParams,
      monthlyUnits: financialPlan.expectedMonthlyUnits || businessParams.monthlyUnits,
      monthlyFixedCost: financialPlan.monthlyFixedCost || businessParams.monthlyFixedCost,
      variableCostMargin: (financialPlan.monthlyVariableCostMargin / 100) || businessParams.variableCostMargin,
      unitDirectCost: productsServices.averageUnitCost || businessParams.unitDirectCost,
      profitMargin: (productsServices.averageProfitMargin / 100) || businessParams.profitMargin,
      initialInvestment: financialPlan.initialInvestment || businessParams.initialInvestment,
      marketingCosts: {
        advertisingCostPercentage: marketingStrategy?.advertisingCostPercentage || businessParams.marketingCosts.advertisingCostPercentage,
        advertisingTaxRate: businessParams.marketingCosts.advertisingTaxRate,
        contentProductionCost: marketingStrategy?.contentProductionCost || businessParams.marketingCosts.contentProductionCost,
        influencerCost: marketingStrategy?.influencerMarketingCost || businessParams.marketingCosts.influencerCost,
        marketingTeamCost: marketingStrategy?.marketingTeamCost || businessParams.marketingCosts.marketingTeamCost,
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
