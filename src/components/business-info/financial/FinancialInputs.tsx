
import React from "react";
import { FinancialPlan } from "@/types/business-info";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InfoIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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
  // حساب القيمة الافتراضية مع مراعاة القيم الفارغة
  const getDefaultValue = (value: number | undefined, defaultVal = 0) => {
    if (value === undefined || value === null) return defaultVal;
    return value;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <Label htmlFor="monthlyFixedCost">
            التكاليف الثابتة الشهرية
            <span className="text-destructive"> *</span>
          </Label>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <InfoIcon className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-80 text-sm">
                المصاريف التي لا تتغير بزيادة الإنتاج مثل الإيجار والرواتب الثابتة
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Input
          id="monthlyFixedCost"
          name="monthlyFixedCost"
          type="number"
          placeholder="أدخل التكاليف الثابتة الشهرية"
          value={getDefaultValue(data.monthlyFixedCost)}
          onChange={onInputChange}
          min={0}
          step={100}
          className={getFieldError("monthlyFixedCost") ? "border-destructive" : ""}
        />
        {getFieldError("monthlyFixedCost") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("monthlyFixedCost")}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <Label htmlFor="monthlyVariableCostMargin">
            نسبة التكاليف المتغيرة (%)
            <span className="text-destructive"> *</span>
          </Label>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <InfoIcon className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-80 text-sm">
                نسبة التكاليف التي تتغير مع تغير حجم الإنتاج
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Input
          id="monthlyVariableCostMargin"
          name="monthlyVariableCostMargin"
          type="number"
          placeholder="أدخل نسبة التكاليف المتغيرة"
          value={getDefaultValue(data.monthlyVariableCostMargin)}
          onChange={onInputChange}
          min={0}
          max={100}
          step={1}
          className={getFieldError("monthlyVariableCostMargin") ? "border-destructive" : ""}
        />
        {getFieldError("monthlyVariableCostMargin") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("monthlyVariableCostMargin")}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <Label htmlFor="expectedMonthlyUnits">
            المبيعات الشهرية المتوقعة (وحدات)
            <span className="text-destructive"> *</span>
          </Label>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <InfoIcon className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-80 text-sm">
                عدد الوحدات التي تتوقع بيعها شهريًا
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Input
          id="expectedMonthlyUnits"
          name="expectedMonthlyUnits"
          type="number"
          placeholder="أدخل عدد الوحدات المتوقع بيعها شهريا"
          value={getDefaultValue(data.expectedMonthlyUnits)}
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
        <div className="flex items-center gap-1.5">
          <Label htmlFor="expectedRevenueGrowth">
            نمو الإيرادات المتوقع سنويا (%)
          </Label>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <InfoIcon className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-80 text-sm">
                نسبة النمو السنوي المتوقعة في الإيرادات
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Input
          id="expectedRevenueGrowth"
          name="expectedRevenueGrowth"
          type="number"
          placeholder="أدخل نسبة نمو الإيرادات المتوقعة"
          value={getDefaultValue(data.expectedRevenueGrowth)}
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
        <div className="flex items-center gap-1.5">
          <Label htmlFor="initialInvestment">
            الاستثمار الأولي
            <span className="text-destructive"> *</span>
          </Label>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <InfoIcon className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-80 text-sm">
                رأس المال اللازم لبدء المشروع
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Input
          id="initialInvestment"
          name="initialInvestment"
          type="number"
          placeholder="أدخل قيمة الاستثمار الأولي"
          value={getDefaultValue(data.initialInvestment)}
          onChange={onInputChange}
          min={0}
          step={1000}
          className={getFieldError("initialInvestment") ? "border-destructive" : ""}
        />
        {getFieldError("initialInvestment") && (
          <p className="text-sm font-medium text-destructive">{getFieldError("initialInvestment")}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center gap-1.5">
          <Label htmlFor="breakEvenTimeframe">
            فترة استرداد رأس المال (بالأشهر)
          </Label>
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <InfoIcon className="h-4 w-4 text-muted-foreground cursor-help" />
              </TooltipTrigger>
              <TooltipContent className="max-w-80 text-sm">
                الفترة المتوقعة لاسترداد رأس المال المستثمر
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Input
          id="breakEvenTimeframe"
          name="breakEvenTimeframe"
          type="number"
          placeholder="أدخل فترة استرداد رأس المال المتوقعة"
          value={getDefaultValue(data.breakEvenTimeframe)}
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
