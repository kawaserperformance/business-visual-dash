
import { useMemo } from "react";
import { useBreakEvenValidation } from "./break-even/useBreakEvenValidation";
import { useBreakEvenChart } from "./break-even/useBreakEvenChart";
import { useBreakEvenState } from "./break-even/useBreakEvenState";
import { useBreakEvenOperations } from "./break-even/useBreakEvenOperations";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessParams } from "@/utils/calculationUtils";

/**
 * هوك محسن للتعامل مع حسابات وبيانات نقطة التعادل مع دعم للتحقق من الصحة ومعالجة الأخطاء
 */
export const useBreakEvenData = () => {
  // استخدام سياق البيانات التجارية للحصول على الدوال الرئيسية
  const { updateBusinessParams, saveAllData } = useBusinessContext();
  
  // استخدام الهوكات الفرعية المتخصصة
  const {
    businessInfo,
    businessParams,
    results,
    isUsingStoredData,
    isLoading,
    setIsLoading,
    isEditMode,
    toggleEditMode
  } = useBreakEvenState();
  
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
  } = useBreakEvenChart(businessParams, results, validateParams);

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
  
  // تغليف دوال العمليات بإدارة حالة التحميل
  const refreshCalculations = useMemo(() => {
    return async () => {
      setIsLoading(true);
      try {
        return await refresh();
      } finally {
        setIsLoading(false);
      }
    };
  }, [refresh, setIsLoading]);
  
  const saveChanges = useMemo(() => {
    return async (params: BusinessParams) => {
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
    };
  }, [save, setIsLoading, toggleEditMode]);

  return {
    businessParams,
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
