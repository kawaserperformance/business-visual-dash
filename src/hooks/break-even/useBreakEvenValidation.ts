
import { useState, useCallback } from "react";
import { BusinessParams } from "@/utils/calculationUtils";
import { notification } from "@/utils/notification";

/**
 * هوك للتحقق من صحة بيانات نقطة التعادل
 */
export const useBreakEvenValidation = () => {
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [hasErrors, setHasErrors] = useState<boolean>(false);
  
  // وظيفة التحقق من صحة المعلمات
  const validateParams = useCallback((params: BusinessParams): boolean => {
    const errors: string[] = [];
    
    // التحقق من القيم السالبة
    if (params.monthlyUnits < 0) {
      errors.push("عدد الوحدات يجب أن يكون أكبر من صفر");
    }
    
    if (params.monthlyFixedCost < 0) {
      errors.push("التكاليف الثابتة يجب أن تكون أكبر من أو تساوي صفر");
    }
    
    if (params.unitDirectCost < 0) {
      errors.push("تكلفة الوحدة يجب أن تكون أكبر من صفر");
    }
    
    if (params.profitMarginPercent < 0 || params.profitMarginPercent > 100) {
      errors.push("هامش الربح يجب أن يكون بين 0% و 100%");
    }
    
    if (params.variableCostPercent < 0 || params.variableCostPercent > 100) {
      errors.push("نسبة التكاليف المتغيرة يجب أن تكون بين 0% و 100%");
    }
    
    // التحقق من منطقية تكاليف التسويق
    const { marketingCosts } = params;
    if (marketingCosts.advertisingCostPercent < 0 || marketingCosts.advertisingCostPercent > 100) {
      errors.push("نسبة تكاليف الإعلان يجب أن تكون بين 0% و 100%");
    }
    
    // تحديث حالة الأخطاء
    setValidationErrors(errors);
    setHasErrors(errors.length > 0);
    
    // إذا كانت هناك أخطاء، اعرض إشعارًا
    if (errors.length > 0) {
      notification.error("خطأ في البيانات", {
        description: errors[0],
      });
      return false;
    }
    
    return true;
  }, []);
  
  // إعادة تعيين حالة التحقق
  const resetValidation = useCallback(() => {
    setValidationErrors([]);
    setHasErrors(false);
  }, []);

  return {
    validateParams,
    validationErrors,
    resetValidation,
    hasErrors
  };
};
