
import { useState } from 'react';
import { BusinessInformation, DEFAULT_BUSINESS_INFO } from "@/types/business-info";
import { BusinessParams } from "@/utils/calculationUtils";
import { toast } from "sonner";
import { saveBusinessInfo } from "@/services/businessInfoSupabase";

export const useBusinessData = (businessParams: BusinessParams) => {
  const [businessInfo, setBusinessInfo] = useState<BusinessInformation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Initialize default business information
  const initializeDefaultBusinessInfo = () => {
    const defaultInfo = {
      ...DEFAULT_BUSINESS_INFO,
      financialPlan: {
        ...DEFAULT_BUSINESS_INFO.financialPlan,
        expectedMonthlyUnits: businessParams.monthlyUnits,
        monthlyFixedCost: businessParams.monthlyFixedCost,
        monthlyVariableCostMargin: businessParams.variableCostMargin * 100,
      },
      productsServices: {
        ...DEFAULT_BUSINESS_INFO.productsServices,
        averageUnitCost: businessParams.unitDirectCost,
        averageProfitMargin: businessParams.profitMargin * 100,
      },
      marketingStrategy: {
        ...DEFAULT_BUSINESS_INFO.marketingStrategy,
        advertisingCostPercentage: businessParams.marketingCosts.advertisingCostPercentage,
        contentProductionCost: businessParams.marketingCosts.contentProductionCost,
        influencerMarketingCost: businessParams.marketingCosts.influencerCost,
        marketingTeamCost: businessParams.marketingCosts.marketingTeamCost,
      }
    };
    
    setBusinessInfo(defaultInfo);
    setIsLoading(false);
    
    toast.success("تم تهيئة البيانات الافتراضية", {
      description: "لم نتمكن من العثور على بيانات محفوظة، تم تهيئة بيانات افتراضية"
    });
    
    return defaultInfo;
  };

  // Update specific field in business info
  const updateBusinessInfo = (field: keyof BusinessInformation, data: any) => {
    setBusinessInfo((prev) => {
      if (!prev) return null;
      return { ...prev, [field]: data };
    });
  };

  // Save business data to database
  const saveAllData = async (updatedInfo?: BusinessInformation) => {
    try {
      setIsLoading(true);
      const dataToSave = updatedInfo || businessInfo;
      
      if (!dataToSave) {
        throw new Error("No data to save");
      }
      
      // Pass the userId as a string (empty string for now, will be replaced by actual userId)
      const result = await saveBusinessInfo("", dataToSave);
      
      if (result) {
        toast.success("تم حفظ البيانات", {
          description: "تم حفظ بيانات النشاط التجاري بنجاح"
        });
        return true;
      } else {
        throw new Error("Failed to save data");
      }
    } catch (error) {
      console.error("Error saving business data:", error);
      toast.error("خطأ في حفظ البيانات", {
        description: "لم نتمكن من حفظ البيانات، يرجى المحاولة مرة أخرى."
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    businessInfo,
    setBusinessInfo,
    isLoading,
    setIsLoading,
    initializeDefaultBusinessInfo,
    updateBusinessInfo,
    saveAllData,
  };
};
