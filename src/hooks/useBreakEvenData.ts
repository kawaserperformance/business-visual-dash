
import { useMemo, useState, useCallback, useEffect } from "react";
import { generateBreakEvenChartData } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { notification } from "@/utils/notification";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { useFormValidation } from "@/hooks/business/useFormValidation";
import { useFormErrorHandling } from "@/hooks/business/useFormErrorHandling";

/**
 * هوك محسن للتعامل مع حسابات وبيانات نقطة التعادل مع دعم للتحقق من الصحة ومعالجة الأخطاء
 */
export const useBreakEvenData = () => {
  const {
    businessInfo,
    businessParams,
    calculationResults: results,
    syncBusinessInfoWithParams,
    updateBusinessParams,
    saveAllData
  } = useBusinessContext();
  
  // استخدام هوك التحقق من البيانات لإدارة الأخطاء بطريقة مركزية
  const { 
    errors: validationErrors, 
    validateField,
    validateForm, 
    resetValidation,
    hasErrors 
  } = useFormValidation();
  
  // استخدام هوك إدارة الأخطاء لتوحيد التعامل مع الأخطاء
  const { 
    isProcessing, 
    error,
    handleOperation, 
    clearError 
  } = useFormErrorHandling();
  
  // حالات الخطأ والتحميل
  const [hasError, setHasError] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  
  // استخدام معلومات النشاط التجاري المحفوظة لتحديث businessParams
  const isUsingStoredData = useMemo(() => {
    return businessInfo !== null && 
           businessInfo.financialPlan?.monthlyFixedCost > 0 && 
           businessInfo.productsServices?.averageUnitCost > 0;
  }, [businessInfo]);
  
  // استخدام useMemo لتجنب الحسابات المتكررة والتحديثات غير الضرورية
  const syncedBusinessParams = useMemo(() => {
    if (businessInfo && isUsingStoredData) {
      return syncBusinessInfoWithParams(businessInfo);
    }
    return businessParams;
  }, [businessInfo, businessParams, syncBusinessInfoWithParams, isUsingStoredData]);

  /**
   * التحقق من صحة البيانات قبل توليد البيانات
   * دالة متكاملة للتحقق من عدة معاملات في وقت واحد
   */
  const validateParams = useCallback((params: BusinessParams): boolean => {
    resetValidation();
    
    const validationRules = {
      'monthlyFixedCost': { 
        value: params.monthlyFixedCost, 
        rules: { 
          required: true, 
          min: 0, 
          message: "يجب أن تكون التكاليف الثابتة الشهرية أكبر من صفر" 
        },
        label: "التكاليف الثابتة الشهرية"
      },
      'unitDirectCost': { 
        value: params.unitDirectCost, 
        rules: { 
          required: true, 
          min: 0, 
          message: "يجب أن تكون تكلفة الوحدة أكبر من صفر" 
        },
        label: "تكلفة الوحدة"
      },
      'profitMarginPercent': { 
        value: params.profitMarginPercent, 
        rules: { 
          required: true, 
          min: 0, 
          max: 100, 
          message: "يجب أن تكون نسبة هامش الربح بين 0 و 100" 
        },
        label: "هامش الربح"
      },
      'monthlyUnits': { 
        value: params.monthlyUnits, 
        rules: { 
          required: true, 
          min: 0, 
          message: "يجب أن يكون عدد الوحدات الشهرية أكبر من صفر" 
        },
        label: "عدد الوحدات الشهرية"
      },
      'variableCostPercent': { 
        value: params.variableCostPercent, 
        rules: { 
          min: 0, 
          max: 100, 
          message: "يجب أن تكون نسبة التكاليف المتغيرة بين 0 و 100" 
        },
        label: "التكاليف المتغيرة"
      },
      'marketingCosts.advertisingCostPercent': { 
        value: params.marketingCosts.advertisingCostPercent, 
        rules: { 
          min: 0, 
          max: 100, 
          message: "يجب أن تكون نسبة تكلفة الإعلانات بين 0 و 100" 
        },
        label: "نسبة تكلفة الإعلان"
      },
    };
    
    // استخدام validateForm لتنفيذ جميع قواعد التحقق
    return validateForm(validationRules);
  }, [validateForm, resetValidation]);
  
  // توليد بيانات المخطط البياني لنقطة التعادل مع معالجة الأخطاء
  const breakEvenChartData = useMemo(() => {
    try {
      // تجنب إنشاء بيانات المخطط إذا كانت البيانات غير صالحة
      if (!validateParams(syncedBusinessParams)) {
        setHasError(true);
        return [];
      }
      
      const data = generateBreakEvenChartData(syncedBusinessParams, results);
      setHasError(false);
      return data;
    } catch (error) {
      console.error("خطأ في توليد بيانات مخطط نقطة التعادل:", error);
      setHasError(true);
      
      notification.error("خطأ في حسابات نقطة التعادل", {
        description: "حدث خطأ أثناء معالجة البيانات. يرجى التحقق من المدخلات والمحاولة مرة أخرى."
      });
      
      return [];
    }
  }, [syncedBusinessParams, results, validateParams]);
  
  // تبديل وضع التعديل
  const toggleEditMode = useCallback(() => {
    // إعادة تعيين الأخطاء عند تبديل وضع التعديل
    resetValidation();
    clearError();
    setIsEditMode(prev => !prev);
  }, [resetValidation, clearError]);
  
  // تحديث البيانات مع تحسين رسائل المستخدم
  const refreshCalculations = useCallback(() => {
    return handleOperation(async () => {
      setIsLoading(true);
      
      try {
        if (businessInfo) {
          syncBusinessInfoWithParams(businessInfo);
          notification.success("تم تحديث البيانات بنجاح", {
            description: "تم تحديث جميع الحسابات"
          });
        }
        setHasError(false);
        return true;
      } finally {
        setIsLoading(false);
      }
    }, { actionName: 'تحديث الحسابات', notificationId: 'refresh-data' });
  }, [businessInfo, syncBusinessInfoWithParams, handleOperation]);
  
  // حفظ التغييرات مع إدارة أفضل للخطأ
  const saveChanges = useCallback(async (params: BusinessParams) => {
    return handleOperation(async () => {
      setIsLoading(true);
      
      try {
        // التحقق من صحة البيانات قبل الحفظ
        if (!validateParams(params)) {
          // إذا كانت هناك أخطاء في التحقق، أظهرها للمستخدم
          notification.error("خطأ في البيانات المدخلة", {
            description: "يرجى تصحيح الأخطاء قبل حفظ البيانات."
          });
          return false;
        }
        
        updateBusinessParams(params);
        await saveAllData();
        setIsEditMode(false);
        setHasError(false);
        return true;
      } finally {
        setIsLoading(false);
      }
    }, { 
      actionName: 'حفظ البيانات', 
      notificationId: 'save-changes',
      // إظهار إشعار النجاح فقط عند نجاح العملية
      silent: false 
    });
  }, [updateBusinessParams, saveAllData, validateParams, handleOperation]);
  
  // تحسين تحميل البيانات عند بدء عرض الصفحة
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  // تحويل أخطاء التحقق إلى مصفوفة من النصوص
  const validationErrorsList = useMemo(() => {
    return Object.values(validationErrors);
  }, [validationErrors]);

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
    validationErrors: validationErrorsList,
    validateParams
  };
};
