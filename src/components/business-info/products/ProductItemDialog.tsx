
import React from "react";
import { ProductService } from "@/types/business-info";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ProductItemForm } from "./ProductItemForm";
import { useProductItemForm } from "@/hooks/business/useProductItemForm";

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
  // Use our extracted form handler hook
  const { handleInputChange } = useProductItemForm({ 
    initialData: formData,
    currentItem 
  });

  // Create a combined input handler that updates both the local and parent state
  const handleCombinedInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    handleInputChange(e);
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === "name" || name === "description" ? value : Number(value) || 0
    }));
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
            onInputChange={handleCombinedInputChange}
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
