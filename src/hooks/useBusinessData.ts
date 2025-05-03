
import { useState, useEffect } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { getBusinessInfo, saveBusinessInfo } from "@/services/businessInfoSupabase";
import { toast } from "sonner";
import { BusinessParams, calculateBusinessMetrics } from "@/utils/calculationUtils";

export const useBusinessData = (businessParams: BusinessParams) => {
  const [businessInfo, setBusinessInfo] = useState<BusinessInformation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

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
    return defaultInfo;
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
  const saveAllData = async (updatedInfo: BusinessInformation | null = null) => {
    try {
      if (!businessInfo && !updatedInfo) return;
      
      const infoToSave = updatedInfo || businessInfo;
      if (!infoToSave) return;
      
      const saveResult = await saveBusinessInfo(infoToSave, true);
      
      if (saveResult) {
        toast("تم الحفظ بنجاح", {
          description: "تم حفظ بيانات النشاط التجاري والحسابات المالية بنجاح"
        });
        
        // Update local state with the saved data
        setBusinessInfo(infoToSave);
        return true;
      }
      
      throw new Error("فشل في حفظ البيانات");
    } catch (error: any) {
      console.error("Error saving business data:", error);
      toast("خطأ في حفظ البيانات", {
          description: error.message || "لم نتمكن من حفظ البيانات، يرجى المحاولة مرة أخرى."
      });
      return false;
    }
  };

  return {
    businessInfo,
    setBusinessInfo,
    isLoading,
    setIsLoading,
    initializeDefaultBusinessInfo,
    updateBusinessInfo,
    saveAllData
  };
};
