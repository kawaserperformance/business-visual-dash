
import { useState, useCallback, useEffect } from "react";
import { notification } from "@/utils/notification";

export interface UseBusinessFormProps<T> {
  initialData: T;
  onUpdate: (data: Partial<T>) => void;
  onFieldChange?: () => void;
  fieldLabels?: Record<string, string>;
  validateData?: (data: T) => { isValid: boolean; errors?: string[] };
  debugMode?: boolean;
}

export function useBusinessForm<T>({
  initialData,
  onUpdate,
  onFieldChange,
  fieldLabels = {},
  validateData,
  debugMode = false
}: UseBusinessFormProps<T>) {
  const [formData, setFormData] = useState<T>(initialData);
  const [errors, setErrors] = useState<string[]>([]);
  const [lastUpdatedField, setLastUpdatedField] = useState<string | null>(null);
  const [pendingChanges, setPendingChanges] = useState<boolean>(false);

  // Update local form data when initialData changes (e.g., from API)
  useEffect(() => {
    if (JSON.stringify(initialData) !== JSON.stringify(formData)) {
      if (debugMode) console.log("📥 Form data updated from external source", { initialData });
      setFormData(initialData);
      setPendingChanges(false);
    }
  }, [initialData, debugMode]);

  // Handle input change for simple inputs with improved logging
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setLastUpdatedField(name);
    setPendingChanges(true);
    
    if (debugMode) console.log(`🖊️ Input change: ${name} = ${value} (${type})`);
    
    // Handle nested properties (using dot notation)
    if (name.includes('.')) {
      const [parentKey, childKey] = name.split('.');
      setFormData(prev => {
        const newData = {
          ...prev,
          [parentKey]: {
            ...((prev as any)[parentKey] || {}),
            [childKey]: type === 'number' ? Number(value) : value,
          },
        };
        if (debugMode) console.log("📝 Updated form data (nested)", { parentKey, childKey, newData });
        return newData;
      });
    } else {
      // Handle regular properties
      setFormData(prev => {
        const newData = {
          ...prev,
          [name]: type === 'number' ? Number(value) : value,
        };
        if (debugMode) console.log("📝 Updated form data", { name, newData });
        return newData;
      });
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  }, [onFieldChange, debugMode]);

  // Handle number input change
  const handleNumberChange = useCallback((name: string, value: number) => {
    setLastUpdatedField(name);
    setPendingChanges(true);
    
    if (debugMode) console.log(`🔢 Number change: ${name} = ${value}`);
    
    if (name.includes('.')) {
      const [parentKey, childKey] = name.split('.');
      setFormData(prev => {
        const newData = {
          ...prev,
          [parentKey]: {
            ...((prev as any)[parentKey] || {}),
            [childKey]: value,
          },
        };
        if (debugMode) console.log("📝 Updated form data (nested number)", { parentKey, childKey, newData });
        return newData;
      });
    } else {
      setFormData(prev => {
        const newData = {
          ...prev,
          [name]: value,
        };
        if (debugMode) console.log("📝 Updated form data (number)", { name, newData });
        return newData;
      });
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  }, [onFieldChange, debugMode]);

  // Update a specific field with any value
  const updateField = useCallback((name: string, value: any) => {
    setLastUpdatedField(name);
    setPendingChanges(true);
    
    if (debugMode) console.log(`🔄 Update field: ${name}`, value);
    
    if (name.includes('.')) {
      const [parentKey, childKey] = name.split('.');
      setFormData(prev => {
        const newData = {
          ...prev,
          [parentKey]: {
            ...((prev as any)[parentKey] || {}),
            [childKey]: value,
          },
        };
        if (debugMode) console.log("📝 Updated form data (nested field)", { parentKey, childKey, newData });
        return newData;
      });
    } else {
      setFormData(prev => {
        const newData = {
          ...prev,
          [name]: value,
        };
        if (debugMode) console.log("📝 Updated form data (field)", { name, newData });
        return newData;
      });
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  }, [onFieldChange, debugMode]);

  // Handle form submission with improved feedback
  const handleSubmit = useCallback((e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }
    
    if (debugMode) console.log("📤 Form submit", { formData });
    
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
    
    try {
      if (debugMode) console.log("💾 Updating data via onUpdate callback", formData);
      onUpdate(formData);
      notification.success("تم حفظ البيانات", {
        description: "تم تحديث بيانات النشاط التجاري بنجاح"
      });
      setPendingChanges(false);
      return true;
    } catch (error) {
      console.error("Error updating business data:", error);
      notification.error("حدث خطأ أثناء حفظ البيانات", {
        description: "يرجى المحاولة مرة أخرى"
      });
      return false;
    }
  }, [formData, onUpdate, validateData, debugMode]);

  // Reset form to initial data
  const resetForm = useCallback(() => {
    if (debugMode) console.log("🔄 Form reset to initial data", { initialData });
    setFormData(initialData);
    setErrors([]);
    setPendingChanges(false);
  }, [initialData, debugMode]);

  return {
    formData,
    errors,
    setFormData,
    handleInputChange,
    handleNumberChange,
    updateField,
    handleSubmit,
    resetForm,
    lastUpdatedField,
    pendingChanges
  };
}
