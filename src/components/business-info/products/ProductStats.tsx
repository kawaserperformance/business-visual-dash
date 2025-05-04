
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/utils/formatting/formatters";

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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-2">
        <Label>متوسط تكلفة الوحدة</Label>
        <Input value={formatCurrency(averageUnitCost)} disabled />
      </div>
      <div className="space-y-2">
        <Label>متوسط سعر البيع</Label>
        <Input value={formatCurrency(averageSellingPrice)} disabled />
      </div>
      <div className="space-y-2">
        <Label>متوسط هامش الربح</Label>
        <Input value={`${averageProfitMargin.toFixed(2)}%`} disabled />
      </div>
    </div>
  );
};
