
import React from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { InfoTooltip } from "@/components/ui/info-tooltip";

interface BudgetSimulatorProps {
  simulatedBudget: number;
  totalBudget: number;
  onSimulatedBudgetChange: (value: number) => void;
  onApplySimulatedBudget: () => void;
}

export const BudgetSimulator: React.FC<BudgetSimulatorProps> = ({
  simulatedBudget,
  totalBudget,
  onSimulatedBudgetChange,
  onApplySimulatedBudget
}) => {
  // تنسيق العملة
  const formatCurrency = (value: number) => {
    return value.toLocaleString('ar-SA');
  };
  
  return (
    <div className="pt-2">
      <div className="flex items-center gap-2">
        <Label className="text-sm font-medium pb-1 block">محاكاة تأثير تغيير الميزانية:</Label>
        <InfoTooltip content="استخدم شريط التمرير لمحاكاة تأثير زيادة أو تقليل الميزانية الإجمالية على النتائج المتوقعة" />
      </div>
      <Slider
        defaultValue={[totalBudget]}
        max={500000}
        step={10000}
        value={[simulatedBudget]}
        onValueChange={(value) => onSimulatedBudgetChange(value[0])}
        className="w-full"
      />
      <div className="flex justify-between text-sm text-muted-foreground pt-1">
        <span>{formatCurrency(100000)}</span>
        <span>{formatCurrency(300000)}</span>
        <span>{formatCurrency(500000)}</span>
      </div>
      {simulatedBudget !== totalBudget && (
        <Button 
          size="sm" 
          onClick={onApplySimulatedBudget}
          className="w-full mt-2"
        >
          تطبيق الميزانية المقترحة: {formatCurrency(simulatedBudget)}
        </Button>
      )}
    </div>
  );
};
