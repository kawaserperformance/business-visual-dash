import React, { useState } from "react";
import { ProductsServices, ProductService } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Plus, Trash, Edit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "name" || name === "description" ? value : Number(value)
    });
  };

  const openAddDialog = () => {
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

  const handleSaveItem = () => {
    const newItems = [...data.items];
    
    if (currentItem) {
      // Edit existing item
      const index = newItems.findIndex(item => item.id === currentItem.id);
      if (index !== -1) {
        newItems[index] = { ...currentItem, ...formData };
      }
    } else {
      // Add new item
      newItems.push({
        id: Date.now().toString(),
        ...formData
      });
    }
    
    // Calculate averages
    const avgUnitCost = newItems.reduce((sum, item) => sum + item.unitCost, 0) / newItems.length;
    const avgSellingPrice = newItems.reduce((sum, item) => sum + item.sellingPrice, 0) / newItems.length;
    const avgProfitMargin = newItems.reduce((sum, item) => sum + item.profitMargin, 0) / newItems.length;
    
    onUpdate({
      items: newItems,
      averageUnitCost: avgUnitCost || 0,
      averageSellingPrice: avgSellingPrice || 0,
      averageProfitMargin: avgProfitMargin || 0
    });
    
    if (onFieldChange) {
      onFieldChange();
    }
    
    setIsDialogOpen(false);
  };

  const handleDeleteItem = (id: string) => {
    const newItems = data.items.filter(item => item.id !== id);
    
    // Calculate averages
    const avgUnitCost = newItems.length ? newItems.reduce((sum, item) => sum + item.unitCost, 0) / newItems.length : 0;
    const avgSellingPrice = newItems.length ? newItems.reduce((sum, item) => sum + item.sellingPrice, 0) / newItems.length : 0;
    const avgProfitMargin = newItems.length ? newItems.reduce((sum, item) => sum + item.profitMargin, 0) / newItems.length : 0;
    
    onUpdate({
      items: newItems,
      averageUnitCost: avgUnitCost,
      averageSellingPrice: avgSellingPrice,
      averageProfitMargin: avgProfitMargin
    });
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  const calculateProfitMargin = () => {
    if (formData.unitCost > 0 && formData.sellingPrice > 0) {
      const margin = (formData.sellingPrice - formData.unitCost) / formData.sellingPrice;
      setFormData({
        ...formData,
        profitMargin: parseFloat((margin * 100).toFixed(2))
      });
    }
  };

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
          {data.items.length === 0 ? (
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
                    {data.items.map((item) => (
                      <tr key={item.id} className="hover:bg-muted/50">
                        <td className="py-3 px-4 border-b">{item.name}</td>
                        <td className="py-3 px-4 border-b">{item.description}</td>
                        <td className="py-3 px-4 border-b">{item.unitCost}</td>
                        <td className="py-3 px-4 border-b">{item.sellingPrice}</td>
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
                  <Input value={data.averageUnitCost.toFixed(2)} disabled />
                </div>
                <div className="space-y-2">
                  <Label>متوسط سعر البيع</Label>
                  <Input value={data.averageSellingPrice.toFixed(2)} disabled />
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
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">اسم المنتج/الخدمة</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="أدخل اسم المنتج أو الخدمة"
              />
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
                <Label htmlFor="unitCost">تكلفة الوحدة</Label>
                <Input
                  id="unitCost"
                  name="unitCost"
                  type="number"
                  value={formData.unitCost}
                  onChange={handleInputChange}
                  onBlur={calculateProfitMargin}
                  min={0}
                  step={0.01}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="sellingPrice">سعر البيع</Label>
                <Input
                  id="sellingPrice"
                  name="sellingPrice"
                  type="number"
                  value={formData.sellingPrice}
                  onChange={handleInputChange}
                  onBlur={calculateProfitMargin}
                  min={0}
                  step={0.01}
                />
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
              />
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
