
import { useState, useEffect, useCallback, useMemo } from "react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessParams } from "@/utils/calculationUtils";
import { toast } from "sonner";
import { useBreakEvenValidation } from "./break-even/useBreakEvenValidation";
import { useBreakEvenChart } from "./break-even/useBreakEvenChart";
import { useBreakEvenOperations } from "./break-even/useBreakEvenOperations";

/**
 * هوك محسن للتعامل مع حسابات وبيانات نقطة التعادل مع دعم للتحقق من الصحة ومعالجة الأخطاء
 */
export const useBreakEvenData = () => {
  // استخدام سياق البيانات التجارية للحصول على الدوال الرئيسية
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
  const isUsingStoredData = useMemo(() => {
    return businessInfo !== null && 
      typeof businessInfo?.financialPlan?.monthlyFixedCost === 'number' && 
      businessInfo.financialPlan.monthlyFixedCost > 0 && 
      typeof businessInfo?.productsServices?.averageUnitCost === 'number' && 
      businessInfo.productsServices.averageUnitCost > 0;
  }, [businessInfo]);
  
  // استخدام useMemo لتجنب الحسابات المتكررة والتحديثات غير الضرورية
  const syncedBusinessParams = useMemo(() => {
    if (isUsingStoredData && businessInfo) {
      return syncBusinessInfoWithParams(businessInfo);
    }
    return businessParams;
  }, [isUsingStoredData, businessInfo, businessParams, syncBusinessInfoWithParams]);

  // استخدام هوك التحقق من صحة البيانات
  const { 
    validateParams, 
    validationErrors,
    resetValidation,
    hasErrors
  } = useBreakEvenValidation();
  
  // استخدام هوك لبيانات الرسم البياني
  const {
    breakEvenChartData,
    hasError,
    setHasError
  } = useBreakEvenChart(syncedBusinessParams, results, validateParams);
  
  // استخدام هوك للعمليات
  const {
    isProcessing,
    error,
    refreshCalculations: refresh,
    saveChanges: save,
    clearError
  } = useBreakEvenOperations(
    updateBusinessParams, 
    saveAllData, 
    validateParams,
    setHasError
  );
  
  // تبديل وضع التعديل
  const toggleEditMode = useCallback(() => {
    setIsEditMode(prev => !prev);
  }, []);
  
  // تغليف دوال العمليات بإدارة حالة التحميل
  const refreshCalculations = useCallback(() => {
    setIsLoading(true);
    try {
      return refresh();
    } finally {
      setIsLoading(false);
    }
  }, [refresh, setIsLoading]);
  
  const saveChanges = useCallback(async (params: BusinessParams) => {
    setIsLoading(true);
    try {
      const result = await save(params);
      if (result) {
        toggleEditMode();
      }
      return result;
    } finally {
      setIsLoading(false);
    }
  }, [save, setIsLoading, toggleEditMode]);
  
  // تحسين تحميل البيانات عند بدء عرض الصفحة
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  return {
    businessParams: syncedBusinessParams,
    results,
    breakEvenChartData,
    isUsingStoredData,
    refreshCalculations,
    isLoading,
    isEditMode,
    isProcessing,
    toggleEditMode,
    saveChanges,
    hasError,
    validationErrors,
    validateParams,
    clearError
  };
};
