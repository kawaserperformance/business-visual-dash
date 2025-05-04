
import React, { useEffect } from "react";
import { ProductService } from "@/types/business-info";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ProductItemForm } from "./ProductItemForm";
import { useProductItemForm } from "@/hooks/business/useProductItemForm";
import { calculateProfitMargin } from "@/components/business-info/form-utils/productCalculator";

interface ProductItemDialogProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  currentItem: ProductService | null;
  formData: Omit<ProductService, "id">;
  setFormData: React.Dispatch<React.SetStateAction<Omit<ProductService, "id">>>;
  onSave: () => void;
  getFieldError: (fieldName: string) => string | null;
}

export const ProductItemDialog: React.FC<ProductItemDialogProps> = ({
  isOpen,
  setIsOpen,
  currentItem,
  formData,
  setFormData,
  onSave,
  getFieldError
}) => {
  // Reset form data when the dialog opens with a new or different item
  useEffect(() => {
    if (isOpen && currentItem) {
      setFormData({
        name: currentItem.name,
        description: currentItem.description,
        unitCost: currentItem.unitCost,
        sellingPrice: currentItem.sellingPrice,
        profitMargin: currentItem.profitMargin,
        type: currentItem.type,
        price: currentItem.price,
        cost: currentItem.cost,
        category: currentItem.category,
      });
    } else if (isOpen && !currentItem) {
      // Reset form for new item
      setFormData({
        name: "",
        description: "",
        unitCost: 0,
        sellingPrice: 0,
        profitMargin: 0,
        type: "product",
        price: 0,
        cost: 0,
        category: "default",
      });
    }
  }, [isOpen, currentItem, setFormData]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => {
      const newData = {
        ...prev,
        [name]: name === "name" || name === "description" ? value : Number(value) || 0
      };
      
      // Auto-calculate profit margin when cost or selling price changes
      if (name === "unitCost" || name === "sellingPrice") {
        const unitCost = name === "unitCost" ? Number(value) || 0 : prev.unitCost;
        const sellingPrice = name === "sellingPrice" ? Number(value) || 0 : prev.sellingPrice;
        
        newData.profitMargin = calculateProfitMargin(unitCost, sellingPrice);
      }
      
      return newData;
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle>
            {currentItem ? "تعديل منتج/خدمة" : "إضافة منتج/خدمة جديدة"}
          </DialogTitle>
          <DialogDescription>
            أدخل بيانات المنتج أو الخدمة بدقة لتحليل التكاليف والأرباح بشكل صحيح.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4">
          <ProductItemForm 
            formData={formData}
            onInputChange={handleInputChange}
            getFieldError={getFieldError}
          />
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            إلغاء
          </Button>
          <Button onClick={onSave}>
            حفظ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
