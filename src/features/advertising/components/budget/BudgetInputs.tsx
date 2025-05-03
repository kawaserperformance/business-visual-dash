
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { InfoTooltip } from "@/components/ui/info-tooltip";

interface BudgetInputsProps {
  planName: string;
  totalBudget: number;
  onPlanNameChange: (value: string) => void;
  onTotalBudgetChange: (value: number) => void;
}

export const BudgetInputs: React.FC<BudgetInputsProps> = ({
  planName,
  totalBudget,
  onPlanNameChange,
  onTotalBudgetChange
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          تحديد الميزانية وتوزيعها على المنصات
          <InfoTooltip content="حدد الميزانية الإجمالية التي ترغب بتخصيصها للإعلانات، ثم وزعها على المنصات المختلفة" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="planName">اسم الخطة</Label>
            <Input
              id="planName"
              value={planName}
              onChange={(e) => onPlanNameChange(e.target.value)}
              placeholder="أدخل اسماً للخطة الإعلانية"
              className="max-w-xs"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="totalBudget">الميزانية الإجمالية</Label>
            <Input
              id="totalBudget"
              type="number"
              min={1000}
              value={totalBudget}
              onChange={(e) => onTotalBudgetChange(Number(e.target.value))}
              className="max-w-xs"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
