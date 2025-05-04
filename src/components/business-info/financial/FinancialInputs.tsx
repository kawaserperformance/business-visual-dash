
import React from "react";
import { FinancialPlan } from "@/types/business-info";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FinancialInputsProps {
  data: FinancialPlan;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  getFieldError?: (fieldName: string) => string | null;
}

export const FinancialInputs: React.FC<FinancialInputsProps> = ({
  data,
  onInputChange,
  getFieldError = () => null
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <Label htmlFor="monthlyFixedCost">
          التكاليف الثابتة الشهرية
          <span className="text-destructive"> *</span>
        </Label>
        <Input
          id="monthlyFixedCost"
          name="monthlyFixedCost"
          type="number"
          placeholder="أدخل التكاليف الثابتة الشهرية"
          value={data.monthlyFixedCost || 0}
          onChange={onInputChange}
          min={0}
          step={100}
          className={getFieldError("monthlyFixedCost") ? "border-destructive" : ""}
        />
        {getFieldError("monthlyFixedCost") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("monthlyFixedCost")}</p>
        )}
        <p className="text-sm text-muted-foreground">
          المصاريف التي لا تتغير بزيادة الإنتاج مثل الإيجار والرواتب الثابتة
        </p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="monthlyVariableCostMargin">
          نسبة التكاليف المتغيرة (%)
          <span className="text-destructive"> *</span>
        </Label>
        <Input
          id="monthlyVariableCostMargin"
          name="monthlyVariableCostMargin"
          type="number"
          placeholder="أدخل نسبة التكاليف المتغيرة"
          value={data.monthlyVariableCostMargin || 0}
          onChange={onInputChange}
          min={0}
          max={100}
          step={1}
          className={getFieldError("monthlyVariableCostMargin") ? "border-destructive" : ""}
        />
        {getFieldError("monthlyVariableCostMargin") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("monthlyVariableCostMargin")}</p>
        )}
        <p className="text-sm text-muted-foreground">
          نسبة التكاليف التي تتغير مع تغير حجم الإنتاج
        </p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="expectedMonthlyUnits">
          المبيعات الشهرية المتوقعة (وحدات)
          <span className="text-destructive"> *</span>
        </Label>
        <Input
          id="expectedMonthlyUnits"
          name="expectedMonthlyUnits"
          type="number"
          placeholder="أدخل عدد الوحدات المتوقع بيعها شهريا"
          value={data.expectedMonthlyUnits || 0}
          onChange={onInputChange}
          min={0}
          step={10}
          className={getFieldError("expectedMonthlyUnits") ? "border-destructive" : ""}
        />
        {getFieldError("expectedMonthlyUnits") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("expectedMonthlyUnits")}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="expectedRevenueGrowth">
          نمو الإيرادات المتوقع سنويا (%)
        </Label>
        <Input
          id="expectedRevenueGrowth"
          name="expectedRevenueGrowth"
          type="number"
          placeholder="أدخل نسبة نمو الإيرادات المتوقعة"
          value={data.expectedRevenueGrowth || 0}
          onChange={onInputChange}
          min={0}
          max={100}
          step={0.5}
          className={getFieldError("expectedRevenueGrowth") ? "border-destructive" : ""}
        />
        {getFieldError("expectedRevenueGrowth") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("expectedRevenueGrowth")}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="initialInvestment">
          الاستثمار الأولي
          <span className="text-destructive"> *</span>
        </Label>
        <Input
          id="initialInvestment"
          name="initialInvestment"
          type="number"
          placeholder="أدخل قيمة الاستثمار الأولي"
          value={data.initialInvestment || 0}
          onChange={onInputChange}
          min={0}
          step={1000}
          className={getFieldError("initialInvestment") ? "border-destructive" : ""}
        />
        {getFieldError("initialInvestment") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("initialInvestment")}</p>
        )}
        <p className="text-sm text-muted-foreground">
          رأس المال اللازم لبدء المشروع
        </p>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="breakEvenTimeframe">
          فترة استرداد رأس المال (بالأشهر)
        </Label>
        <Input
          id="breakEvenTimeframe"
          name="breakEvenTimeframe"
          type="number"
          placeholder="أدخل فترة استرداد رأس المال المتوقعة"
          value={data.breakEvenTimeframe || 0}
          onChange={onInputChange}
          min={0}
          step={1}
          className={getFieldError("breakEvenTimeframe") ? "border-destructive" : ""}
        />
        {getFieldError("breakEvenTimeframe") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("breakEvenTimeframe")}</p>
        )}
      </div>
    </div>
  );
};
