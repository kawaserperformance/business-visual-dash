
import React from "react";
import { FinancialPlan } from "@/types/business-info";
import { Input } from "@/components/ui/input";
import { FormItem, FormLabel, FormControl, FormMessage, FormDescription } from "@/components/ui/form";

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
      <FormItem>
        <FormLabel htmlFor="monthlyFixedCost">
          التكاليف الثابتة الشهرية
          <span className="text-destructive"> *</span>
        </FormLabel>
        <FormControl>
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
        </FormControl>
        {getFieldError("monthlyFixedCost") && (
          <FormMessage>{getFieldError("monthlyFixedCost")}</FormMessage>
        )}
        <FormDescription>
          المصاريف التي لا تتغير بزيادة الإنتاج مثل الإيجار والرواتب الثابتة
        </FormDescription>
      </FormItem>
      
      <FormItem>
        <FormLabel htmlFor="monthlyVariableCostMargin">
          نسبة التكاليف المتغيرة (%)
          <span className="text-destructive"> *</span>
        </FormLabel>
        <FormControl>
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
        </FormControl>
        {getFieldError("monthlyVariableCostMargin") && (
          <FormMessage>{getFieldError("monthlyVariableCostMargin")}</FormMessage>
        )}
        <FormDescription>
          نسبة التكاليف التي تتغير مع تغير حجم الإنتاج
        </FormDescription>
      </FormItem>
      
      <FormItem>
        <FormLabel htmlFor="expectedMonthlyUnits">
          المبيعات الشهرية المتوقعة (وحدات)
          <span className="text-destructive"> *</span>
        </FormLabel>
        <FormControl>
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
        </FormControl>
        {getFieldError("expectedMonthlyUnits") && (
          <FormMessage>{getFieldError("expectedMonthlyUnits")}</FormMessage>
        )}
      </FormItem>
      
      <FormItem>
        <FormLabel htmlFor="expectedRevenueGrowth">
          نمو الإيرادات المتوقع سنويا (%)
        </FormLabel>
        <FormControl>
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
        </FormControl>
        {getFieldError("expectedRevenueGrowth") && (
          <FormMessage>{getFieldError("expectedRevenueGrowth")}</FormMessage>
        )}
      </FormItem>
      
      <FormItem>
        <FormLabel htmlFor="initialInvestment">
          الاستثمار الأولي
          <span className="text-destructive"> *</span>
        </FormLabel>
        <FormControl>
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
        </FormControl>
        {getFieldError("initialInvestment") && (
          <FormMessage>{getFieldError("initialInvestment")}</FormMessage>
        )}
        <FormDescription>
          رأس المال اللازم لبدء المشروع
        </FormDescription>
      </FormItem>
      
      <FormItem>
        <FormLabel htmlFor="breakEvenTimeframe">
          فترة استرداد رأس المال (بالأشهر)
        </FormLabel>
        <FormControl>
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
        </FormControl>
        {getFieldError("breakEvenTimeframe") && (
          <FormMessage>{getFieldError("breakEvenTimeframe")}</FormMessage>
        )}
      </FormItem>
    </div>
  );
};
