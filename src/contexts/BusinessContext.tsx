
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams, CalculationResults, calculateBusinessMetrics } from "@/utils/calculationUtils";
import { getBusinessInfo, saveBusinessInfo } from "@/services/businessInfoSupabase";
import { toast } from "@/components/ui/sonner";

type BusinessContextType = {
  businessInfo: BusinessInformation | null;
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  isLoading: boolean;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => void;
  saveAllData: () => Promise<void>;
  refreshData: () => Promise<void>;
};

const defaultBusinessParams: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMargin: 0.3,
  variableCostMargin: 0.1,
  marketingCosts: {
    advertisingCostPercentage: 10,
    advertisingTaxRate: 0.14,
    contentProductionCost: 15000,
    influencerCost: 30000,
    marketingTeamCost: 25000,
  },
};

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const [businessInfo, setBusinessInfo] = useState<BusinessInformation | null>(null);
  const [businessParams, setBusinessParams] = useState<BusinessParams>(defaultBusinessParams);
  const [calculationResults, setCalculationResults] = useState<CalculationResults>(
    calculateBusinessMetrics(defaultBusinessParams)
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load data on initial mount
  useEffect(() => {
    refreshData();
  }, []);

  // Recalculate results whenever business params change
  useEffect(() => {
    const results = calculateBusinessMetrics(businessParams);
    setCalculationResults(results);
    
    // If we have business info, update the financial and marketing data
    if (businessInfo) {
      const updatedInfo = { ...businessInfo };
      
      // Update financial plan data
      updatedInfo.financialPlan = {
        ...updatedInfo.financialPlan,
        monthlyFixedCost: businessParams.monthlyFixedCost,
        monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
        expectedMonthlyUnits: businessParams.monthlyUnits,
        breakEvenTimeframe: Math.ceil(results.breakEvenUnits / businessParams.monthlyUnits)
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
      
      setBusinessInfo(updatedInfo);
    }
  }, [businessParams]);

  // Load all business data from API
  const refreshData = async () => {
    try {
      setIsLoading(true);
      const result = await getBusinessInfo();
      
      if (result.success && result.data) {
        setBusinessInfo(result.data);
        
        // Sync business params with loaded data
        const financialPlan = result.data.financialPlan;
        const marketingStrategy = result.data.marketingStrategy;
        const productsServices = result.data.productsServices;
        
        setBusinessParams(prevParams => ({
          ...prevParams,
          monthlyUnits: financialPlan.expectedMonthlyUnits || prevParams.monthlyUnits,
          unitDirectCost: productsServices.averageUnitCost || prevParams.unitDirectCost,
          monthlyFixedCost: financialPlan.monthlyFixedCost || prevParams.monthlyFixedCost,
          profitMargin: (productsServices.averageProfitMargin / 100) || prevParams.profitMargin,
          variableCostMargin: (financialPlan.monthlyVariableCostMargin / 100) || prevParams.variableCostMargin,
          marketingCosts: {
            ...prevParams.marketingCosts,
            advertisingCostPercentage: marketingStrategy?.advertisingCostPercentage || prevParams.marketingCosts.advertisingCostPercentage,
            contentProductionCost: marketingStrategy?.contentProductionCost || prevParams.marketingCosts.contentProductionCost,
            influencerCost: marketingStrategy?.influencerMarketingCost || prevParams.marketingCosts.influencerCost,
            marketingTeamCost: marketingStrategy?.marketingTeamCost || prevParams.marketingCosts.marketingTeamCost,
          }
        }));
        
        toast({
          title: "تم تحميل البيانات",
          description: "تم تحميل بيانات النشاط التجاري بنجاح"
        });
      } else if (!businessInfo) {
        // Initialize with default data if no data found and we don't have any data yet
        initializeDefaultBusinessInfo();
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      toast({
        title: "خطأ في تحميل البيانات",
        description: "لم نتمكن من تحميل البيانات المحفوظة.",
        variant: "destructive"
      });
      
      // Initialize with default data if an error occurs
      if (!businessInfo) {
        initializeDefaultBusinessInfo();
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  // Initialize default business info structure
  const initializeDefaultBusinessInfo = () => {
    const results = calculateBusinessMetrics(businessParams);
    
    const defaultInfo: BusinessInformation = {
      basicInfo: {
        businessName: "",
        industry: "",
        description: "",
        foundedDate: "",
        employeesCount: 0,
        location: "",
        contactInfo: { email: "", phone: "", website: "", address: "" }
      },
      productsServices: {
        items: [],
        averageUnitCost: businessParams.unitDirectCost,
        averageSellingPrice: results.sellingPrice,
        averageProfitMargin: businessParams.profitMargin * 100
      },
      marketInfo: {
        targetMarket: "",
        marketSize: 0,
        competitors: [],
        marketShare: 0,
        marketGrowthRate: 0,
        targetAudience: ""
      },
      financialPlan: {
        monthlyFixedCost: businessParams.monthlyFixedCost,
        monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
        expectedMonthlyUnits: businessParams.monthlyUnits,
        expectedRevenueGrowth: 0,
        initialInvestment: businessParams.monthlyFixedCost * 3,
        breakEvenTimeframe: Math.ceil(results.breakEvenUnits / businessParams.monthlyUnits)
      },
      marketingStrategy: {
        channels: [],
        marketingBudget: results.totalMarketingCost,
        advertisingCostPercentage: businessParams.marketingCosts.advertisingCostPercentage,
        contentProductionCost: businessParams.marketingCosts.contentProductionCost,
        influencerMarketingCost: businessParams.marketingCosts.influencerCost,
        marketingTeamCost: businessParams.marketingCosts.marketingTeamCost
      }
    };
    
    setBusinessInfo(defaultInfo);
  };

  // Update business parameters (calculation inputs)
  const updateBusinessParams = (params: Partial<BusinessParams>) => {
    setBusinessParams(prevParams => ({
      ...prevParams,
      ...params,
      marketingCosts: {
        ...prevParams.marketingCosts,
        ...(params.marketingCosts || {})
      }
    }));
  };
  
  // Update a specific section of business information
  const updateBusinessInfo = (field: keyof BusinessInformation, data: any) => {
    if (!businessInfo) return;
    
    setBusinessInfo({
      ...businessInfo,
      [field]: {
        ...businessInfo[field],
        ...data
      }
    });
  };
  
  // Save all business data to the database
  const saveAllData = async () => {
    try {
      if (!businessInfo) return;
      
      // Make sure business info reflects the latest business params and calculation results
      const results = calculateBusinessMetrics(businessParams);
      const updatedInfo = { ...businessInfo };
      
      // Update financial plan data
      updatedInfo.financialPlan = {
        ...updatedInfo.financialPlan,
        monthlyFixedCost: businessParams.monthlyFixedCost,
        monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
        expectedMonthlyUnits: businessParams.monthlyUnits,
        breakEvenTimeframe: Math.ceil(results.breakEvenUnits / businessParams.monthlyUnits)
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
      
      const saveResult = await saveBusinessInfo(updatedInfo);
      
      if (saveResult.success) {
        toast({
          title: "تم الحفظ بنجاح",
          description: "تم حفظ بيانات النشاط التجاري والحسابات المالية بنجاح"
        });
        
        // Update local state with the saved data
        setBusinessInfo(updatedInfo);
        return;
      }
      
      throw new Error(saveResult.error || "فشل في حفظ البيانات");
    } catch (error: any) {
      console.error("Error saving business data:", error);
      toast({
        title: "خطأ في حفظ البيانات",
        description: error.message || "لم نتمكن من حفظ البيانات، يرجى المحاولة مرة أخرى.",
        variant: "destructive"
      });
    }
  };

  return (
    <BusinessContext.Provider
      value={{
        businessInfo,
        businessParams,
        calculationResults,
        isLoading,
        updateBusinessParams,
        updateBusinessInfo,
        saveAllData,
        refreshData
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

// Custom hook to use the business context
export const useBusinessContext = (): BusinessContextType => {
  const context = useContext(BusinessContext);
  
  if (context === undefined) {
    throw new Error("useBusinessContext must be used within a BusinessProvider");
  }
  
  return context;
};
