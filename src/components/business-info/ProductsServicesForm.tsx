
import React, { useState } from "react";
import { ProductsServices, ProductService } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Plus } from "lucide-react";
import { useBusinessDataValidation } from "@/hooks/business/useBusinessDataValidation";
import { notification } from "@/utils/notification";
import { ProductItemDialog } from "./products/ProductItemDialog";
import { ProductsTable } from "./products/ProductsTable";
import { ProductStats } from "./products/ProductStats";
import { calculateProductAverages } from "./form-utils/productCalculator";
import { useBusinessForm } from "@/hooks/business/useBusinessForm";

interface ProductsServicesFormProps {
  data: ProductsServices;
  onUpdate: (data: Partial<ProductsServices>) => void;
  onFieldChange?: () => void;
}

export const ProductsServicesForm: React.FC<ProductsServicesFormProps> = ({ 
  data, 
  onUpdate, 
  onFieldChange 
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<ProductService | null>(null);
  const [formData, setFormData] = useState<Omit<ProductService, "id">>({
    name: "",
    description: "",
    unitCost: 0,
    sellingPrice: 0,
    profitMargin: 0
  });

  const { validateField, showValidationErrors, resetErrors, getFieldError } = useBusinessDataValidation();
  
  const { formData: productsData, updateField } = useBusinessForm<ProductsServices>({
    initialData: data,
    onUpdate,
    onFieldChange
  });

  const openAddDialog = () => {
    resetErrors();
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
    resetErrors();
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
    const isNameValid = validateField("اسم المنتج", formData.name, { 
      required: true, 
      minLength: 3 
    });
    
    const isCostValid = validateField("تكلفة الوحدة", formData.unitCost, { 
      required: true,
      min: 0
    });
    
    const isSellingPriceValid = validateField("سعر البيع", formData.sellingPrice, { 
      required: true,
      min: 0,
      custom: (value) => {
        if (value < formData.unitCost) {
          return { 
            valid: false, 
            message: "سعر البيع يجب أن يكون أكبر من أو يساوي تكلفة الوحدة" 
          };
        }
        return { valid: true, message: "" };
      }
    });
    
    return isNameValid && isCostValid && isSellingPriceValid;
  };

  const handleSaveItem = () => {
    // التحقق من صحة البيانات
    if (!validateProductData()) {
      showValidationErrors();
      return;
    }
    
    try {
      const newItems = [...(Array.isArray(productsData.items) ? productsData.items : [])];
      
      if (currentItem) {
        // تعديل منتج موجود
        const index = newItems.findIndex(item => item.id === currentItem.id);
        if (index !== -1) {
          newItems[index] = { ...currentItem, ...formData };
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

  // تأكد من أن data.items هي مصفوفة
  const safeItems = Array.isArray(productsData.items) ? productsData.items : [];

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>المنتجات والخدمات</CardTitle>
          <Button onClick={openAddDialog}>
            <Plus className="ml-2 h-4 w-4" />
            إضافة منتج/خدمة
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <ProductsTable 
              items={safeItems}
              onEdit={openEditDialog}
              onDelete={handleDeleteItem}
            />
            
            {safeItems.length > 0 && (
              <>
                <Separator className="my-4" />
                <ProductStats
                  averageUnitCost={productsData.averageUnitCost}
                  averageSellingPrice={productsData.averageSellingPrice}
                  averageProfitMargin={productsData.averageProfitMargin}
                />
              </>
            )}
          </div>
        </CardContent>
      </Card>

      <ProductItemDialog
        isOpen={isDialogOpen}
        setIsOpen={setIsDialogOpen}
        currentItem={currentItem}
        formData={formData}
        setFormData={setFormData}
        onSave={handleSaveItem}
        getFieldError={getFieldError}
      />
    </>
  );
};
