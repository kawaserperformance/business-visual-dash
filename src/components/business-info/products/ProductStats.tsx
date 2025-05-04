
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/utils/formatting/formatters";
import { Card } from "@/components/ui/card";

interface ProductStatsProps {
  averageUnitCost: number;
  averageSellingPrice: number;
  averageProfitMargin: number;
}

export const ProductStats: React.FC<ProductStatsProps> = ({
  averageUnitCost,
  averageSellingPrice,
  averageProfitMargin
}) => {
  return (
    <Card className="p-4 bg-gradient-to-b from-primary-foreground/10 to-primary-foreground/5 border border-primary/10">
      <h3 className="text-lg font-semibold mb-4">إحصائيات المنتجات</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label>متوسط تكلفة الوحدة</Label>
          <Input 
            value={formatCurrency(averageUnitCost)} 
            disabled 
            className="bg-background/50 border-primary/20"
          />
        </div>
        <div className="space-y-2">
          <Label>متوسط سعر البيع</Label>
          <Input 
            value={formatCurrency(averageSellingPrice)} 
            disabled 
            className="bg-background/50 border-primary/20"
          />
        </div>
        <div className="space-y-2">
          <Label>متوسط هامش الربح</Label>
          <Input 
            value={`${averageProfitMargin.toFixed(2)}%`} 
            disabled 
            className="bg-background/50 border-primary/20"
          />
        </div>
      </div>
    </Card>
  );
};
