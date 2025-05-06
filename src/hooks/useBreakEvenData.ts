
import { useMemo, useState, useCallback } from "react";
import { generateBreakEvenChartData } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { notification } from "@/utils/notification";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";

/**
 * هوك محسن للتعامل مع حسابات وبيانات نقطة التعادل مع دعم للتحقق من الصحة ومعالجة الأخطاء
 */
export const useBreakEvenData = () => {
  const {
    businessInfo,
    businessParams,
    calculationResults: results,
    syncBusinessInfoWithParams
  } = useBusinessContext();
  
  // حالات الخطأ والتحميل
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  
  // استخدام معلومات النشاط التجاري المحفوظة لتحديث businessParams
  const isUsingStoredData = useMemo(() => {
    return businessInfo !== null && 
           businessInfo.financialPlan.monthlyFixedCost > 0 && 
           businessInfo.productsServices.averageUnitCost > 0;
  }, [businessInfo]);
  
  // استخدام useMemo لتجنب الحسابات المتكررة والتحديثات غير الضرورية
  const syncedBusinessParams = useMemo(() => {
    if (businessInfo && isUsingStoredData) {
      return syncBusinessInfoWithParams(businessInfo);
    }
    return businessParams;
  }, [businessInfo, businessParams, syncBusinessInfoWithParams, isUsingStoredData]);

  // التحقق من صحة البيانات قبل توليد البيانات
  const validateParams = useCallback((params: BusinessParams): boolean => {
    const errors: string[] = [];
    
    if (params.monthlyFixedCost <= 0) {
      errors.push("يجب أن تكون التكاليف الثابتة الشهرية أكبر من صفر");
    }
    
    if (params.unitDirectCost <= 0) {
      errors.push("يجب أن تكون تكلفة الوحدة أكبر من صفر");
    }
    
    if (params.profitMarginPercent < 0 || params.profitMarginPercent > 100) {
      errors.push("يجب أن تكون نسبة هامش الربح بين 0 و 100");
    }
    
    if (params.monthlyUnits <= 0) {
      errors.push("يجب أن يكون عدد الوحدات الشهرية أكبر من صفر");
    }
    
    // تخزين الأخطاء وإعادة حالة التحقق
    setValidationErrors(errors);
    return errors.length === 0;
  }, []);
  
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

  // دالة محسنة لتحديث المعلمات مع التحقق من الصحة
  const updateParams = useCallback(async (updatedParams: BusinessParams) => {
    setIsProcessing(true);
    
    try {
      // التحقق من صحة البيانات قبل التحديث
      if (!validateParams(updatedParams)) {
        // عرض أول خطأ في الإشعارات
        if (validationErrors.length > 0) {
          notification.error("خطأ في البيانات المدخلة", {
            description: validationErrors[0]
          });
        }
        return false;
      }
      
      // هنا يمكن إضافة المزيد من العمليات مثل حفظ البيانات في قاعدة البيانات
      
      // نجاح التحديث
      notification.success("تم تحديث البيانات", {
        description: "تم تحديث حسابات نقطة التعادل بنجاح"
      });
      
      return true;
    } catch (error) {
      console.error("خطأ في تحديث بيانات نقطة التعادل:", error);
      
      notification.error("فشل تحديث البيانات", {
        description: "حدث خطأ أثناء تحديث البيانات. يرجى المحاولة مرة أخرى."
      });
      
      return false;
    } finally {
      setIsProcessing(false);
    }
  }, [validateParams, validationErrors]);

  // عرض الأخطاء في واجهة المستخدم
  const getFirstValidationError = useCallback(() => {
    return validationErrors.length > 0 ? validationErrors[0] : null;
  }, [validationErrors]);
  
  return {
    businessParams: syncedBusinessParams,
    results,
    breakEvenChartData,
    isUsingStoredData,
    isProcessing,
    hasError,
    validationErrors,
    validateParams,
    updateParams,
    getFirstValidationError
  };
};
