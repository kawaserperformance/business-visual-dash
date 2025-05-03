
import { useState, useCallback } from 'react';
import { notification } from "@/utils/notification";

interface ValidationOptions {
  required?: boolean;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => boolean | { valid: boolean, message: string };
}

interface FieldError {
  field: string;
  message: string;
}

export const useBusinessDataValidation = () => {
  const [errors, setErrors] = useState<FieldError[]>([]);

  // تحقق من صحة حقل واحد
  const validateField = useCallback((fieldName: string, value: any, options: ValidationOptions): boolean => {
    let isValid = true;
    let errorMessage = '';

    // التحقق من الحقول المطلوبة
    if (options.required && (
      value === undefined || 
      value === null || 
      value === '' || 
      (Array.isArray(value) && value.length === 0)
    )) {
      isValid = false;
      errorMessage = 'هذا الحقل مطلوب';
    }
    // التحقق من القيمة الدنيا
    else if (options.min !== undefined && typeof value === 'number' && value < options.min) {
      isValid = false;
      errorMessage = `يجب أن تكون القيمة أكبر من أو تساوي ${options.min}`;
    }
    // التحقق من القيمة القصوى
    else if (options.max !== undefined && typeof value === 'number' && value > options.max) {
      isValid = false;
      errorMessage = `يجب أن تكون القيمة أقل من أو تساوي ${options.max}`;
    }
    // التحقق من الحد الأدنى للطول
    else if (options.minLength !== undefined && typeof value === 'string' && value.length < options.minLength) {
      isValid = false;
      errorMessage = `يجب أن يكون الطول أكبر من أو يساوي ${options.minLength} حرف`;
    }
    // التحقق من الحد الأقصى للطول
    else if (options.maxLength !== undefined && typeof value === 'string' && value.length > options.maxLength) {
      isValid = false;
      errorMessage = `يجب أن يكون الطول أقل من أو يساوي ${options.maxLength} حرف`;
    }
    // التحقق من النمط
    else if (options.pattern && typeof value === 'string' && !options.pattern.test(value)) {
      isValid = false;
      errorMessage = `القيمة غير متطابقة مع النمط المطلوب`;
    }
    // التحقق المخصص
    else if (options.custom) {
      const customResult = options.custom(value);
      
      if (typeof customResult === 'boolean') {
        isValid = customResult;
        errorMessage = customResult ? '' : 'القيمة غير صالحة';
      } else {
        isValid = customResult.valid;
        errorMessage = customResult.valid ? '' : customResult.message;
      }
    }

    // تحديث قائمة الأخطاء
    setErrors(prevErrors => {
      // إزالة الخطأ السابق للحقل إذا كان موجودًا
      const newErrors = prevErrors.filter(error => error.field !== fieldName);
      
      // إضافة الخطأ الجديد إذا كان الحقل غير صالح
      if (!isValid) {
        newErrors.push({ field: fieldName, message: errorMessage });
      }
      
      return newErrors;
    });

    return isValid;
  }, []);

  // تحقق من مجموعة من الحقول دفعة واحدة
  const validateFields = useCallback((fields: { [key: string]: { value: any, options: ValidationOptions }}): boolean => {
    let allValid = true;
    const newErrors: FieldError[] = [];

    // تحقق من كل حقل
    Object.entries(fields).forEach(([fieldName, { value, options }]) => {
      const isFieldValid = validateField(fieldName, value, options);
      if (!isFieldValid) {
        allValid = false;
      }
    });

    return allValid;
  }, [validateField]);

  // إظهار أخطاء التحقق كإشعارات
  const showValidationErrors = useCallback(() => {
    if (errors.length === 0) return;
    
    // عرض الخطأ الأول فقط كإشعار
    notification.error(`خطأ في البيانات المدخلة: ${errors[0].message}`, {
      description: `الحقل: ${errors[0].field}`,
      duration: 5000,
    });
  }, [errors]);

  // إعادة تعيين جميع الأخطاء
  const resetErrors = useCallback(() => {
    setErrors([]);
  }, []);

  // الحصول على خطأ لحقل محدد
  const getFieldError = useCallback((fieldName: string): string | undefined => {
    const error = errors.find(e => e.field === fieldName);
    return error?.message;
  }, [errors]);

  return {
    validateField,
    validateFields,
    showValidationErrors,
    resetErrors,
    getFieldError,
    errors
  };
};
