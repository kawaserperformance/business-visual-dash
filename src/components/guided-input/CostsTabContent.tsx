
import React from "react";
import { FormInputField } from "@/components/dashboard/inputs/FormInputField";
import { BusinessParams } from "@/utils/calculationUtils";

interface CostsTabContentProps {
  localParams: BusinessParams;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function CostsTabContent({ localParams, handleInputChange }: CostsTabContentProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormInputField
        id="monthlyFixedCost"
        name="monthlyFixedCost"
        label="التكاليف الثابتة الشهرية"
        value={localParams.monthlyFixedCost}
        onChange={handleInputChange}
        min="0"
        step="100"
        helperText="مثل الإيجار والرواتب الثابتة والمرافق"
      />
      
      <FormInputField
        id="initialInvestment"
        name="initialInvestment"
        label="الاستثمار الأولي"
        value={localParams.initialInvestment}
        onChange={handleInputChange}
        min="0"
        step="1000"
        helperText="إجمالي رأس المال المستثمر في بدء النشاط"
      />
    </div>
  );
}
