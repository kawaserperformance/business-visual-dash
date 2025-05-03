
import { useState, useEffect } from 'react';
import { BusinessInformation, DEFAULT_BUSINESS_INFO } from "@/types/business-info";
import { BusinessParams } from "@/utils/calculationUtils";
import { toast } from "sonner";
import { saveBusinessInfo } from "@/services/businessInfoSupabase";
import { useAuth } from "@/contexts/AuthContext";

export const useBusinessData = (businessParams: BusinessParams) => {
  const [businessInfo, setBusinessInfo] = useState<BusinessInformation | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const { user } = useAuth();
  
  // تهيئة معلومات النشاط التجاري الافتراضية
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
    
    // حفظ البيانات الافتراضية محلياً
    if (user) {
      localStorage.setItem(`business_info_${user.id}`, JSON.stringify(defaultInfo));
    }
    
    toast.success("تم تهيئة البيانات الافتراضية", {
      description: "لم نتمكن من العثور على بيانات محفوظة، تم تهيئة بيانات افتراضية"
    });
    
    return defaultInfo;
  };

  // تحديث حقل محدد في معلومات النشاط التجاري
  const updateBusinessInfo = (field: keyof BusinessInformation, data: any) => {
    setBusinessInfo((prev) => {
      if (!prev) return null;
      const updated = { ...prev, [field]: data };
      
      // حفظ التحديث محلياً
      if (user) {
        localStorage.setItem(`business_info_${user.id}`, JSON.stringify(updated));
      }
      
      return updated;
    });
  };

  // حفظ بيانات النشاط التجاري في قاعدة البيانات مع حفظ تلقائي مؤجل
  useEffect(() => {
    if (businessInfo && user && lastSavedAt) {
      const now = new Date();
      const timeSinceLastSave = now.getTime() - lastSavedAt.getTime();
      
      // حفظ تلقائي فقط إذا مر أكثر من 30 ثانية منذ آخر حفظ
      if (timeSinceLastSave > 30000) {
        saveAllData();
      }
    }
  }, [businessInfo, user]);

  // حفظ بيانات النشاط التجاري في قاعدة البيانات
  const saveAllData = async (updatedInfo?: BusinessInformation) => {
    try {
      setIsLoading(true);
      const dataToSave = updatedInfo || businessInfo;
      
      if (!dataToSave) {
        throw new Error("No data to save");
      }
      
      // حفظ البيانات محلياً أولاً
      if (user) {
        localStorage.setItem(`business_info_${user.id}`, JSON.stringify(dataToSave));
      }
      
      if (!user) {
        toast.warning("لم يتم تسجيل الدخول", {
          description: "تم حفظ البيانات محلياً فقط، قم بتسجيل الدخول لحفظها على السيرفر"
        });
        setIsLoading(false);
        return true;
      }
      
      // محاولة حفظ البيانات على السيرفر
      const result = await saveBusinessInfo(user.id, dataToSave);
      setLastSavedAt(new Date());
      
      if (result) {
        toast.success("تم حفظ البيانات", {
          description: "تم حفظ بيانات النشاط التجاري بنجاح"
        });
        return true;
      } else {
        // إظهار رسالة تنبيه بأن البيانات تم حفظها محلياً فقط
        toast.warning("تم الحفظ محلياً", {
          description: "تم حفظ البيانات محلياً فقط، سيتم مزامنتها عند توفر الاتصال"
        });
        return true;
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
    lastSavedAt
  };
};
