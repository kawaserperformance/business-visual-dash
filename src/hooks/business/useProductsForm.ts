
import { useState, useEffect } from "react";
import { ProductsServices, ProductService } from "@/types/business-info";
import { useFormValidation } from "@/hooks/business/useFormValidation";
import { useBusinessForm } from "@/hooks/business/useBusinessForm";
import { calculateProductAverages } from "@/components/business-info/form-utils/productCalculator";
import { notification } from "@/utils/notification";

interface UseProductsFormProps {
  data: ProductsServices;
  onUpdate: (data: Partial<ProductsServices>) => void;
  onFieldChange?: () => void;
}

export const useProductsForm = ({ data, onUpdate, onFieldChange }: UseProductsFormProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<ProductService | null>(null);
  const [formData, setFormData] = useState<Omit<ProductService, "id">>({
    name: "",
    description: "",
    unitCost: 0,
    sellingPrice: 0,
    profitMargin: 0
  });

  // Use the useFormValidation hook for form validation
  const { 
    errors, 
    validateField, 
    validateForm, 
    showFirstValidationError,
    resetValidation 
  } = useFormValidation();
  
  const { formData: productsData, updateField } = useBusinessForm<ProductsServices>({
    initialData: data,
    onUpdate,
    onFieldChange
  });

  // Update local state when external data changes
  useEffect(() => {
    if (data && JSON.stringify(data) !== JSON.stringify(productsData)) {
      updateField('items', data.items || []);
      updateField('averageUnitCost', data.averageUnitCost || 0);
      updateField('averageSellingPrice', data.averageSellingPrice || 0);
      updateField('averageProfitMargin', data.averageProfitMargin || 0);
    }
  }, [data]);

  const openAddDialog = () => {
    resetValidation();
    setCurrentItem(null);
    setFormData({
      name: "",
      description: "",
      unitCost: 0,
      sellingPrice: 0,
      profitMargin: 0
    });
    setIsDialogOpen(true);
  };

  const openEditDialog = (item: ProductService) => {
    resetValidation();
    setCurrentItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      unitCost: item.unitCost,
      sellingPrice: item.sellingPrice,
      profitMargin: item.profitMargin
    });
    setIsDialogOpen(true);
  };

  const validateProductData = () => {
    return validateForm({
      name: { 
        value: formData.name, 
        rules: { 
          required: true, 
          minLength: 3 
        },
        label: "اسم المنتج"
      },
      unitCost: { 
        value: formData.unitCost, 
        rules: { 
          required: true,
          min: 0
        },
        label: "تكلفة الوحدة"
      },
      sellingPrice: { 
        value: formData.sellingPrice, 
        rules: { 
          required: true,
          min: 0,
          custom: (value) => {
            if (value < formData.unitCost) {
              return { 
                valid: false, 
                message: "سعر البيع يجب أن يكون أكبر من أو يساوي تكلفة الوحدة" 
              };
            }
            return true;
          }
        },
        label: "سعر البيع"
      }
    });
  };

  const handleSaveItem = () => {
    // التحقق من صحة البيانات
    if (!validateProductData()) {
      showFirstValidationError();
      return;
    }
    
    try {
      const newItems = [...(Array.isArray(productsData.items) ? productsData.items : [])];
      
      if (currentItem) {
        // تعديل منتج موجود
        const index = newItems.findIndex(item => item.id === currentItem.id);
        if (index !== -1) {
          newItems[index] = { 
            ...newItems[index],
            name: formData.name,
            description: formData.description,
            unitCost: formData.unitCost,
            sellingPrice: formData.sellingPrice,
            profitMargin: formData.profitMargin
          };
        }
      } else {
        // إضافة منتج جديد
        newItems.push({
          id: Date.now().toString(),
          ...formData
        });
      }
      
      // حساب المتوسطات
      const averages = calculateProductAverages(newItems);
      
      updateField('items', newItems);
      onUpdate({
        items: newItems,
        ...averages
      });
      
      setIsDialogOpen(false);
      notification.success(currentItem ? "تم تعديل المنتج بنجاح" : "تم إضافة المنتج بنجاح");
    } catch (error) {
      console.error("Error saving product:", error);
      notification.error("حدث خطأ أثناء حفظ المنتج");
    }
  };

  const handleDeleteItem = (id: string) => {
    try {
      const newItems = (Array.isArray(productsData.items) ? productsData.items : []).filter(item => item.id !== id);
      
      // حساب المتوسطات
      const averages = calculateProductAverages(newItems);
      
      updateField('items', newItems);
      onUpdate({
        items: newItems,
        ...averages
      });
      
      notification.success("تم حذف المنتج بنجاح");
    } catch (error) {
      console.error("Error deleting product:", error);
      notification.error("حدث خطأ أثناء حذف المنتج");
    }
  };

  // Helper function to get field error
  const getFieldError = (fieldName: string) => {
    return errors[fieldName] || null;
  };

  // تأكد من أن data.items هي مصفوفة
  const safeItems = Array.isArray(productsData.items) ? productsData.items : [];

  return {
    isDialogOpen,
    setIsDialogOpen,
    currentItem,
    formData,
    setFormData,
    productsData,
    safeItems,
    handleSaveItem,
    handleDeleteItem,
    openAddDialog,
    openEditDialog,
    getFieldError
  };
};
