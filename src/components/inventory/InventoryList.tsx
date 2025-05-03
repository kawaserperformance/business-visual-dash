
import React, { useState } from "react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InfoTooltip } from "@/components/ui/info-tooltip";
import { Edit, Trash2, Package2, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { InventoryItem } from "@/types/business-info";
import { Input } from "@/components/ui/input";

export function InventoryList() {
  const { businessInfo, updateBusinessInfo } = useBusinessContext();
  const [searchQuery, setSearchQuery] = useState("");
  
  // Extract inventory items from context or provide empty array if not exists
  const inventoryItems = businessInfo?.inventory?.items || [];
  
  const handleDeleteItem = (id: string) => {
    const updatedItems = inventoryItems.filter(item => item.id !== id);
    
    updateBusinessInfo("inventory", {
      items: updatedItems
    });
    
    toast.success("تم حذف العنصر بنجاح");
  };
  
  // Filter items based on search query
  const filteredItems = inventoryItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const getStockStatusColor = (current: number, min: number, optimal: number) => {
    if (current <= min) {
      return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
    } else if (current < optimal) {
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400";
    } else {
      return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
    }
  };
  
  const getStockStatusText = (current: number, min: number, optimal: number) => {
    if (current <= min) {
      return "منخفض جداً";
    } else if (current < optimal) {
      return "منخفض";
    } else {
      return "مناسب";
    }
  };
  
  // Show empty state if no items
  if (inventoryItems.length === 0) {
    return (
      <div className="text-center py-8">
        <Package2 className="mx-auto h-12 w-12 text-muted-foreground" />
        <p className="text-muted-foreground mt-4">لا توجد عناصر في المخزون</p>
        <p className="text-sm text-muted-foreground mt-1">يمكنك إضافة عناصر جديدة من خلال تبويب "إضافة عنصر جديد"</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      <div className="w-full max-w-md">
        <Input
          placeholder="بحث عن عنصر..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="mb-4"
        />
      </div>
      
      {filteredItems.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-muted-foreground">لم يتم العثور على نتائج</p>
        </div>
      ) : (
        filteredItems.map(item => (
          <Card key={item.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex justify-between items-start p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-lg">{item.name}</h3>
                    <Badge variant="outline">{item.sku}</Badge>
                    <Badge className={getStockStatusColor(item.currentQuantity, item.minQuantity, item.optimalQuantity)}>
                      {getStockStatusText(item.currentQuantity, item.minQuantity, item.optimalQuantity)}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">الفئة:</span> {item.category}
                    </div>
                    <div>
                      <span className="text-muted-foreground">المورد:</span> {item.supplier}
                    </div>
                    <div>
                      <span className="text-muted-foreground">الكمية الحالية:</span> {item.currentQuantity}
                    </div>
                    <div>
                      <span className="text-muted-foreground">الكمية المثالية:</span> {item.optimalQuantity}
                    </div>
                    <div>
                      <span className="text-muted-foreground">التكلفة للوحدة:</span> {item.unitCost} ريال
                    </div>
                    <div>
                      <span className="text-muted-foreground">آخر تحديث:</span> {item.lastRestockDate}
                    </div>
                  </div>
                  
                  {item.currentQuantity <= item.minQuantity && (
                    <div className="flex items-center text-red-500 text-sm">
                      <AlertTriangle className="h-4 w-4 mr-1" />
                      <span>يجب إعادة طلب هذا العنصر. الكمية أقل من الحد الأدنى.</span>
                    </div>
                  )}
                  
                  {item.notes && (
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium">ملاحظات:</span> {item.notes}
                    </div>
                  )}
                </div>
                
                <div className="flex space-x-2 rtl:space-x-reverse">
                  <InfoTooltip content="تعديل العنصر">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toast.info("سيتم إضافة خاصية التعديل قريباً")}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  </InfoTooltip>
                  <InfoTooltip content="حذف العنصر">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </InfoTooltip>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
