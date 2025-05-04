
import React from "react";
import { FormInputField } from "@/components/dashboard/inputs/FormInputField";
import { BusinessParams } from "@/utils/calculationUtils";

interface ProductionTabContentProps {
  localParams: BusinessParams;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function ProductionTabContent({ localParams, handleInputChange }: ProductionTabContentProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormInputField
        id="monthlyUnits"
        name="monthlyUnits"
        label="عدد الوحدات المتوقع إنتاجها شهرياً"
        value={localParams.monthlyUnits}
        onChange={handleInputChange}
        min="1"
      />
      
      <FormInputField
        id="unitDirectCost"
        name="unitDirectCost"
        label="تكلفة إنتاج المنتج المباشرة (متوسط الوحدة)"
        value={localParams.unitDirectCost}
        onChange={handleInputChange}
        min="0"
        step="0.01"
      />
      
      <FormInputField
        id="profitMarginPercent"
        name="profitMarginPercent"
        label="هامش الربح المتوقع (%)"
        value={localParams.profitMarginPercent}
        onChange={handleInputChange}
        min="0"
        max="100"
        step="1"
        helperText="قيمة بين 0 و 100 (مثال: 30 تعني 30%)"
      />
      
      <FormInputField
        id="variableCostPercent"
        name="variableCostPercent"
        label="هامش التكلفة المتغيرة لإنتاج كل قطعة جديدة (%)"
        value={localParams.variableCostPercent}
        onChange={handleInputChange}
        min="0"
        max="100"
        step="1"
        helperText="قيمة بين 0 و 100 (مثال: 10 تعني 10%)"
      />
    </div>
  );
}
