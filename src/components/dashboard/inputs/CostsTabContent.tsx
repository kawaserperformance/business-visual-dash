
import React from "react";
import { FormInputField } from "./FormInputField";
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
        label="التكلفة الثابتة الشهرية"
        value={localParams.monthlyFixedCost}
        onChange={handleInputChange}
        min="0"
        helperText="الإيجارات، المرتبات الثابتة، إلخ"
      />
    </div>
  );
}
