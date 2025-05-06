
import { useState, useCallback, useEffect } from "react";
import { BusinessParams } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";
import { useBusinessContext } from "@/contexts/BusinessContext";

/**
 * هوك لإدارة حالة نقطة التعادل والمعلمات التجارية
 */
export const useBreakEvenState = () => {
  const {
    businessInfo,
    businessParams,
    calculationResults: results,
    syncBusinessInfoWithParams,
    updateBusinessParams,
    saveAllData
  } = useBusinessContext();
  
  // حالات التحميل والخطأ والتعديل
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  
  // استخدام معلومات النشاط التجاري المحفوظة لتحديث businessParams
  const isUsingStoredData = businessInfo !== null && 
                            businessInfo.financialPlan?.monthlyFixedCost > 0 && 
                            businessInfo.productsServices?.averageUnitCost > 0;
  
  // استخدام useMemo لتجنب الحسابات المتكررة والتحديثات غير الضرورية
  const syncedBusinessParams = isUsingStoredData && businessInfo 
    ? syncBusinessInfoWithParams(businessInfo)
    : businessParams;

  // تبديل وضع التعديل
  const toggleEditMode = useCallback(() => {
    setIsEditMode(prev => !prev);
  }, []);
  
  // تحسين تحميل البيانات عند بدء عرض الصفحة
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  return {
    businessInfo,
    businessParams: syncedBusinessParams,
    results,
    isUsingStoredData,
    isLoading,
    setIsLoading,
    isEditMode,
    toggleEditMode
  };
};
