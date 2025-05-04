
import { useState, useCallback, useEffect } from "react";
import { notification } from "@/utils/notification";

export interface UseBusinessFormProps<T> {
  initialData: T;
  onUpdate: (data: Partial<T>) => void;
  onFieldChange?: () => void;
  fieldLabels?: Record<string, string>;
  validateData?: (data: T) => { isValid: boolean; errors?: string[] };
}

export function useBusinessForm<T>({
  initialData,
  onUpdate,
  onFieldChange,
  fieldLabels = {},
  validateData
}: UseBusinessFormProps<T>) {
  const [formData, setFormData] = useState<T>(initialData);
  const [errors, setErrors] = useState<string[]>([]);

  // Update local form data when initialData changes (e.g., from API)
  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  // Handle input change for simple inputs
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    // Handle nested properties (using dot notation)
    if (name.includes('.')) {
      const [parentKey, childKey] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parentKey]: {
          ...((prev as any)[parentKey] || {}),
          [childKey]: type === 'number' ? Number(value) : value,
        },
      }));
    } else {
      // Handle regular properties
      setFormData(prev => ({
        ...prev,
        [name]: type === 'number' ? Number(value) : value,
      }));
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  }, [onFieldChange]);

  // Handle number input change
  const handleNumberChange = useCallback((name: string, value: number) => {
    if (name.includes('.')) {
      const [parentKey, childKey] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parentKey]: {
          ...((prev as any)[parentKey] || {}),
          [childKey]: value,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  }, [onFieldChange]);

  // Update a specific field with any value
  const updateField = useCallback((name: string, value: any) => {
    if (name.includes('.')) {
      const [parentKey, childKey] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parentKey]: {
          ...((prev as any)[parentKey] || {}),
          [childKey]: value,
        },
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  }, [onFieldChange]);

  // Handle form submission
  const handleSubmit = useCallback((e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    // Optional validation
    if (validateData) {
      const validation = validateData(formData);
      if (!validation.isValid) {
        setErrors(validation.errors || []);
        
        // Show first error as notification
        if (validation.errors && validation.errors.length > 0) {
          notification.error("خطأ في البيانات", { 
            description: validation.errors[0]
          });
        }
        
        return false;
      }
    }
    
    setErrors([]);
    onUpdate(formData);
    return true;
  }, [formData, onUpdate, validateData]);

  // Reset form to initial data
  const resetForm = useCallback(() => {
    setFormData(initialData);
    setErrors([]);
  }, [initialData]);

  return {
    formData,
    errors,
    setFormData,
    handleInputChange,
    handleNumberChange,
    updateField,
    handleSubmit,
    resetForm
  };
}
