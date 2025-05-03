
import React, { useState, useEffect } from "react";
import { ProductsServices, ProductService } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash, Edit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { useBusinessDataValidation } from "@/hooks/business/useBusinessDataValidation";
import { notification } from "@/utils/notification";
import { formatCurrency, safeCalculate } from "@/utils/formatting/formatters";

interface ProductsServicesFormProps {
  data: ProductsServices;
  onUpdate: (data: Partial<ProductsServices>) => void;
  onFieldChange?: () => void;
}

export const ProductsServicesForm: React.FC<ProductsServicesFormProps> = ({ data, onUpdate, onFieldChange }) => {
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
        
        if (sellingPrice > 0) {
          const profitMargin = ((sellingPrice - unitCost) / sellingPrice) * 100;
          updatedData.profitMargin = parseFloat(profitMargin.toFixed(2));
        }
      }
      
      return updatedData;
    });
  };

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
      const newItems = [...(Array.isArray(data.items) ? data.items : [])];
      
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
      
      // حساب المتوسطات بطريقة آمنة
      const avgUnitCost = newItems.length > 0 ? 
        newItems.reduce((sum, item) => sum + (item.unitCost || 0), 0) / newItems.length : 0;
      
      const avgSellingPrice = newItems.length > 0 ? 
        newItems.reduce((sum, item) => sum + (item.sellingPrice || 0), 0) / newItems.length : 0;
      
      const avgProfitMargin = newItems.length > 0 ? 
        newItems.reduce((sum, item) => sum + (item.profitMargin || 0), 0) / newItems.length : 0;
      
      onUpdate({
        items: newItems,
        averageUnitCost: parseFloat(avgUnitCost.toFixed(2)),
        averageSellingPrice: parseFloat(avgSellingPrice.toFixed(2)),
        averageProfitMargin: parseFloat(avgProfitMargin.toFixed(2))
      });
      
      if (onFieldChange) {
        onFieldChange();
      }
      
      setIsDialogOpen(false);
      notification.success(currentItem ? "تم تعديل المنتج بنجاح" : "تم إضافة المنتج بنجاح");
    } catch (error) {
      console.error("Error saving product:", error);
      notification.error("حدث خطأ أثناء حفظ المنتج");
    }
  };

  const handleDeleteItem = (id: string) => {
    try {
      const newItems = (Array.isArray(data.items) ? data.items : []).filter(item => item.id !== id);
      
      // حساب المتوسطات بطريقة آمنة
      const avgUnitCost = newItems.length ? 
        newItems.reduce((sum, item) => sum + (item.unitCost || 0), 0) / newItems.length : 0;
      
      const avgSellingPrice = newItems.length ? 
        newItems.reduce((sum, item) => sum + (item.sellingPrice || 0), 0) / newItems.length : 0;
      
      const avgProfitMargin = newItems.length ? 
        newItems.reduce((sum, item) => sum + (item.profitMargin || 0), 0) / newItems.length : 0;
      
      onUpdate({
        items: newItems,
        averageUnitCost: parseFloat(avgUnitCost.toFixed(2)),
        averageSellingPrice: parseFloat(avgSellingPrice.toFixed(2)),
        averageProfitMargin: parseFloat(avgProfitMargin.toFixed(2))
      });
      
      if (onFieldChange) {
        onFieldChange();
      }
      
      notification.success("تم حذف المنتج بنجاح");
    } catch (error) {
      console.error("Error deleting product:", error);
      notification.error("حدث خطأ أثناء حذف المنتج");
    }
  };

  // حساب هامش الربح تلقائيًا عند تغيير تكلفة الوحدة أو سعر البيع
  const calculateProfitMargin = () => {
    if (formData.unitCost >= 0 && formData.sellingPrice > 0) {
      const margin = safeCalculate('divide', 
        safeCalculate('subtract', formData.sellingPrice, formData.unitCost), 
        formData.sellingPrice, 
        0
      ) * 100;
      
      setFormData(prev => ({
        ...prev,
        profitMargin: parseFloat(margin.toFixed(2))
      }));
    }
  };

  // تأكد من أن data.items هي مصفوفة
  const safeItems = Array.isArray(data.items) ? data.items : [];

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
          {safeItems.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              لم يتم إضافة أي منتجات أو خدمات بعد.
              <br />
              اضغط على زر "إضافة منتج/خدمة" لإضافة منتج أو خدمة جديدة.
            </div>
          ) : (
            <div className="space-y-6">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="text-right py-3 px-4 border-b">الاسم</th>
                      <th className="text-right py-3 px-4 border-b">الوصف</th>
                      <th className="text-right py-3 px-4 border-b">التكلفة</th>
                      <th className="text-right py-3 px-4 border-b">سعر البيع</th>
                      <th className="text-right py-3 px-4 border-b">هامش الربح</th>
                      <th className="text-center py-3 px-4 border-b">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {safeItems.map((item) => (
                      <tr key={item.id} className="hover:bg-muted/50">
                        <td className="py-3 px-4 border-b">{item.name}</td>
                        <td className="py-3 px-4 border-b">{item.description}</td>
                        <td className="py-3 px-4 border-b">{formatCurrency(item.unitCost)}</td>
                        <td className="py-3 px-4 border-b">{formatCurrency(item.sellingPrice)}</td>
                        <td className="py-3 px-4 border-b">{item.profitMargin}%</td>
                        <td className="py-3 px-4 border-b text-center">
                          <div className="flex justify-center gap-2">
                            <Button variant="ghost" size="sm" onClick={() => openEditDialog(item)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleDeleteItem(item.id)}>
                              <Trash className="h-4 w-4 text-destructive" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <Separator className="my-4" />
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>متوسط تكلفة الوحدة</Label>
                  <Input value={formatCurrency(data.averageUnitCost)} disabled />
                </div>
                <div className="space-y-2">
                  <Label>متوسط سعر البيع</Label>
                  <Input value={formatCurrency(data.averageSellingPrice)} disabled />
                </div>
                <div className="space-y-2">
                  <Label>متوسط هامش الربح</Label>
                  <Input value={`${data.averageProfitMargin.toFixed(2)}%`} disabled />
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle>
              {currentItem ? "تعديل منتج/خدمة" : "إضافة منتج/خدمة جديدة"}
            </DialogTitle>
            <DialogDescription>
              أدخل بيانات المنتج أو الخدمة بدقة لتحليل التكاليف والأرباح بشكل صحيح.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">
                اسم المنتج/الخدمة
                <span className="text-destructive"> *</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="أدخل اسم المنتج أو الخدمة"
                className={getFieldError("اسم المنتج") ? "border-destructive" : ""}
              />
              {getFieldError("اسم المنتج") && (
                <p className="text-xs text-destructive mt-1">{getFieldError("اسم المنتج")}</p>
              )}
            </div>
            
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
              <div className="space-y-2">
                <Label htmlFor="unitCost">
                  تكلفة الوحدة
                  <span className="text-destructive"> *</span>
                </Label>
                <Input
                  id="unitCost"
                  name="unitCost"
                  type="number"
                  value={formData.unitCost}
                  onChange={handleInputChange}
                  onBlur={calculateProfitMargin}
                  min={0}
                  step={0.01}
                  className={getFieldError("تكلفة الوحدة") ? "border-destructive" : ""}
                />
                {getFieldError("تكلفة الوحدة") && (
                  <p className="text-xs text-destructive mt-1">{getFieldError("تكلفة الوحدة")}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="sellingPrice">
                  سعر البيع
                  <span className="text-destructive"> *</span>
                </Label>
                <Input
                  id="sellingPrice"
                  name="sellingPrice"
                  type="number"
                  value={formData.sellingPrice}
                  onChange={handleInputChange}
                  onBlur={calculateProfitMargin}
                  min={0}
                  step={0.01}
                  className={getFieldError("سعر البيع") ? "border-destructive" : ""}
                />
                {getFieldError("سعر البيع") && (
                  <p className="text-xs text-destructive mt-1">{getFieldError("سعر البيع")}</p>
                )}
              </div>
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
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleSaveItem}>
              حفظ
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
