
import React from "react";
import { FormField } from "./FormField";

interface AdvancedFieldsProps {
  errors: any;
  register: any;
  visible: boolean;
}

export const AdvancedFields: React.FC<AdvancedFieldsProps> = ({
  errors,
  register,
  visible
}) => {
  if (!visible) return null;
  
  return (
    <>
      <FormField
        id="initialInvestment"
        label="الاستثمار المبدئي (ريال)"
        step="1000"
        min="0"
        placeholder="أدخل الاستثمار المبدئي"
        value=""
        error={errors.initialInvestment?.message}
        register={register}
      />

      <FormField
        id="marketingBudget"
        label="ميزانية التسويق الشهرية (ريال)"
        step="100"
        min="0"
        placeholder="أدخل ميزانية التسويق"
        value=""
        error={errors.marketingBudget?.message}
        register={register}
      />
    </>
  );
};
