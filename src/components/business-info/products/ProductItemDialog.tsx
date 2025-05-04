
import React from "react";
import { ProductService } from "@/types/business-info";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { calculateProfitMargin } from "../form-utils/productCalculator";
import { Form, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";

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
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updatedData = {
        ...prev,
        [name]: name === "name" || name === "description" ? value : Number(value) || 0
      };
      
      // Auto-calculate profit margin when cost or selling price changes
      if (name === "unitCost" || name === "sellingPrice") {
        const unitCost = name === "unitCost" ? Number(value) || 0 : prev.unitCost;
        const sellingPrice = name === "sellingPrice" ? Number(value) || 0 : prev.sellingPrice;
        
        updatedData.profitMargin = calculateProfitMargin(unitCost, sellingPrice);
      }
      
      return updatedData;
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
        <Form>
          <div className="grid gap-4 py-4">
            <FormItem className="space-y-2">
              <FormLabel htmlFor="name">
                اسم المنتج/الخدمة
                <span className="text-destructive"> *</span>
              </FormLabel>
              <FormControl>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="أدخل اسم المنتج أو الخدمة"
                  className={getFieldError("name") ? "border-destructive" : ""}
                />
              </FormControl>
              {getFieldError("name") && (
                <FormMessage>{getFieldError("name")}</FormMessage>
              )}
            </FormItem>
            
            <div className="space-y-2">
              <Label htmlFor="description">وصف المنتج/الخدمة</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="وصف مختصر للمنتج أو الخدمة"
                rows={3}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <FormItem className="space-y-2">
                <FormLabel htmlFor="unitCost">
                  تكلفة الوحدة
                  <span className="text-destructive"> *</span>
                </FormLabel>
                <FormControl>
                  <Input
                    id="unitCost"
                    name="unitCost"
                    type="number"
                    value={formData.unitCost}
                    onChange={handleInputChange}
                    min={0}
                    step={0.01}
                    className={getFieldError("unitCost") ? "border-destructive" : ""}
                  />
                </FormControl>
                {getFieldError("unitCost") && (
                  <FormMessage>{getFieldError("unitCost")}</FormMessage>
                )}
              </FormItem>
              
              <FormItem className="space-y-2">
                <FormLabel htmlFor="sellingPrice">
                  سعر البيع
                  <span className="text-destructive"> *</span>
                </FormLabel>
                <FormControl>
                  <Input
                    id="sellingPrice"
                    name="sellingPrice"
                    type="number"
                    value={formData.sellingPrice}
                    onChange={handleInputChange}
                    min={0}
                    step={0.01}
                    className={getFieldError("sellingPrice") ? "border-destructive" : ""}
                  />
                </FormControl>
                {getFieldError("sellingPrice") && (
                  <FormMessage>{getFieldError("sellingPrice")}</FormMessage>
                )}
              </FormItem>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="profitMargin">هامش الربح (%)</Label>
              <Input
                id="profitMargin"
                name="profitMargin"
                type="number"
                value={formData.profitMargin}
                onChange={handleInputChange}
                min={0}
                max={100}
                step={0.01}
                disabled
              />
              <p className="text-xs text-muted-foreground mt-1">
                يتم حساب هامش الربح تلقائيًا بناءً على تكلفة الوحدة وسعر البيع
              </p>
            </div>
          </div>
        </Form>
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
