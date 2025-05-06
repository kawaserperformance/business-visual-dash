
import { useCallback } from "react";
import { BusinessParams } from "@/utils/calculationUtils";
import { useFormValidation } from "@/hooks/business/useFormValidation";

/**
 * هوك للتحقق من صحة بيانات نقطة التعادل
 */
export const useBreakEvenValidation = () => {
  // استخدام هوك التحقق من البيانات لإدارة الأخطاء بطريقة مركزية
  const { 
    errors: validationErrors, 
    validateField,
    validateForm, 
    resetValidation,
    hasErrors 
  } = useFormValidation();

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

  // تحويل أخطاء التحقق إلى مصفوفة من النصوص
  const validationErrorsList = Object.values(validationErrors);

  return {
    validateParams,
    validationErrors: validationErrorsList,
    resetValidation,
    hasErrors
  };
};
