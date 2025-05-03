
import React from "react";
import { FinancialPlan } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FinancialPlanFormProps {
  data: FinancialPlan;
  onUpdate: (data: Partial<FinancialPlan>) => void;
  onFieldChange?: () => void;
}

export const FinancialPlanForm: React.FC<FinancialPlanFormProps> = ({ data, onUpdate, onFieldChange }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onUpdate({ [name]: Number(value) });
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>التخطيط المالي</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="initialInvestment">الاستثمار المبدئي (ريال)</Label>
              <Input
                id="initialInvestment"
                name="initialInvestment"
                type="number"
                value={data.initialInvestment}
                onChange={handleInputChange}
                min={0}
                step={1000}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="breakEvenTimeframe">الفترة المتوقعة لنقطة التعادل (بالأشهر)</Label>
              <Input
                id="breakEvenTimeframe"
                name="breakEvenTimeframe"
                type="number"
                value={data.breakEvenTimeframe}
                onChange={handleInputChange}
                min={0}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="monthlyFixedCost">التكاليف الثابتة الشهرية (ريال)</Label>
              <Input
                id="monthlyFixedCost"
                name="monthlyFixedCost"
                type="number"
                value={data.monthlyFixedCost}
                onChange={handleInputChange}
                min={0}
                step={100}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="monthlyVariableCostMargin">هامش التكلفة المتغيرة (%)</Label>
              <Input
                id="monthlyVariableCostMargin"
                name="monthlyVariableCostMargin"
                type="number"
                value={data.monthlyVariableCostMargin}
                onChange={handleInputChange}
                min={0}
                max={100}
                step={0.1}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="expectedMonthlyUnits">عدد الوحدات المتوقعة شهرياً</Label>
              <Input
                id="expectedMonthlyUnits"
                name="expectedMonthlyUnits"
                type="number"
                value={data.expectedMonthlyUnits}
                onChange={handleInputChange}
                min={0}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="expectedRevenueGrowth">نسبة النمو المتوقعة للإيرادات سنوياً (%)</Label>
              <Input
                id="expectedRevenueGrowth"
                name="expectedRevenueGrowth"
                type="number"
                value={data.expectedRevenueGrowth}
                onChange={handleInputChange}
                min={0}
                max={100}
                step={0.1}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
