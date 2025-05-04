
import { useState, useCallback } from 'react';
import { notification } from "@/utils/notification";

export interface ValidationRule<T = any> {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: T, formData?: any) => boolean | { valid: boolean; message: string };
  message?: string;
}

export interface FieldConfig {
  name: string;
  label: string;
  rules: ValidationRule;
}

export function useFormValidation() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateField = useCallback((field: string, value: any, rules: ValidationRule, formData?: any): boolean => {
    // Required validation
    if (rules.required && (value === undefined || value === null || value === '')) {
      setErrors(prev => ({ ...prev, [field]: rules.message || 'هذا الحقل مطلوب' }));
      return false;
    }

    // Min length validation
    if (rules.minLength !== undefined && typeof value === 'string' && value.length < rules.minLength) {
      setErrors(prev => ({ 
        ...prev, 
        [field]: rules.message || `يجب أن يحتوي على ${rules.minLength} أحرف على الأقل` 
      }));
      return false;
    }

    // Max length validation
    if (rules.maxLength !== undefined && typeof value === 'string' && value.length > rules.maxLength) {
      setErrors(prev => ({ 
        ...prev, 
        [field]: rules.message || `يجب أن لا يزيد عن ${rules.maxLength} أحرف` 
      }));
      return false;
    }

    // Min value validation
    if (rules.min !== undefined && typeof value === 'number' && value < rules.min) {
      setErrors(prev => ({ 
        ...prev, 
        [field]: rules.message || `يجب أن تكون القيمة أكبر من أو تساوي ${rules.min}` 
      }));
      return false;
    }

    // Max value validation
    if (rules.max !== undefined && typeof value === 'number' && value > rules.max) {
      setErrors(prev => ({ 
        ...prev, 
        [field]: rules.message || `يجب أن تكون القيمة أقل من أو تساوي ${rules.max}` 
      }));
      return false;
    }

    // Pattern validation
    if (rules.pattern && typeof value === 'string' && !rules.pattern.test(value)) {
      setErrors(prev => ({ 
        ...prev, 
        [field]: rules.message || 'القيمة المدخلة غير صالحة' 
      }));
      return false;
    }

    // Custom validation
    if (rules.custom) {
      const result = rules.custom(value, formData);
      if (typeof result === 'boolean') {
        if (!result) {
          setErrors(prev => ({ 
            ...prev, 
            [field]: rules.message || 'القيمة المدخلة غير صالحة' 
          }));
          return false;
        }
      } else {
        if (!result.valid) {
          setErrors(prev => ({ ...prev, [field]: result.message || 'القيمة المدخلة غير صالحة' }));
          return false;
        }
      }
    }

    // Clear error if field is valid
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
    
    return true;
  }, []);

  const validateForm = useCallback((fields: Record<string, { value: any; rules: ValidationRule; label?: string }>, formData?: any): boolean => {
    let isValid = true;
    const newErrors: Record<string, string> = {};

    // Validate all fields
    Object.entries(fields).forEach(([field, { value, rules, label }]) => {
      if (!validateField(field, value, rules, formData)) {
        isValid = false;
        // Store the error message in our local error state
        if (errors[field]) {
          newErrors[field] = errors[field];
        }
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [errors, validateField]);

  const showValidationError = useCallback((fieldName: string) => {
    if (errors[fieldName]) {
      notification.error(errors[fieldName]);
    }
  }, [errors]);

  const showFirstValidationError = useCallback(() => {
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      notification.error(errors[errorKeys[0]]);
      return true;
    }
    return false;
  }, [errors]);

  const resetValidation = useCallback(() => {
    setErrors({});
  }, []);

  return {
    errors,
    validateField,
    validateForm,
    showValidationError,
    showFirstValidationError,
    resetValidation,
    hasErrors: Object.keys(errors).length > 0
  };
}
