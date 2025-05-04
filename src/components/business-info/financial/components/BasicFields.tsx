
import React from "react";
import { FormField } from "./FormField";

interface BasicFieldsProps {
  errors: any;
  register: any;
}

export const BasicFields: React.FC<BasicFieldsProps> = ({
  errors,
  register
}) => {
  return (
    <>
      <FormField
        id="monthlyFixedCost"
        label="التكلفة الثابتة الشهرية (ريال)"
        step="100"
        min="0"
        placeholder="أدخل التكلفة الثابتة الشهرية"
        value=""
        error={errors.monthlyFixedCost?.message}
        register={register}
      />

      <FormField
        id="monthlyVariableCost"
        label="تكلفة الوحدة المتغيرة (ريال)"
        step="1"
        min="0"
        placeholder="أدخل تكلفة الوحدة المتغيرة"
        value=""
        error={errors.monthlyVariableCost?.message}
        register={register}
      />

      <FormField
        id="monthlyVolume"
        label="حجم المبيعات الشهرية (وحدة)"
        step="10"
        min="0"
        placeholder="أدخل حجم المبيعات الشهرية"
        value=""
        error={errors.monthlyVolume?.message}
        register={register}
      />

      <FormField
        id="unitPrice"
        label="سعر الوحدة (ريال)"
        step="1"
        min="0"
        placeholder="أدخل سعر الوحدة"
        value=""
        error={errors.unitPrice?.message}
        register={register}
      />
    </>
  );
};
