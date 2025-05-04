
import React from "react";
import { FinancialPlan } from "@/types/business-info";
import { Card, CardContent } from "@/components/ui/card";
import { FormHeader } from "./form-sections/FormHeader";
import { FinancialInputs } from "./financial/FinancialInputs";
import { calculateFinancialPlanCompletion } from "./form-utils/financialCalculator";
import { useBusinessForm } from "@/hooks/business/useBusinessForm";
import { useFormValidation } from "@/hooks/business/useFormValidation";

interface FinancialPlanFormProps {
  data: FinancialPlan;
  onUpdate: (data: Partial<FinancialPlan>) => void;
  onFieldChange?: () => void;
}

export const FinancialPlanForm: React.FC<FinancialPlanFormProps> = ({ 
  data, 
  onUpdate, 
  onFieldChange 
}) => {
  const { errors, validateField, validateForm, showFirstValidationError } = useFormValidation();
  
  const { formData, handleInputChange, handleSubmit } = useBusinessForm<FinancialPlan>({
    initialData: data,
    onUpdate,
    onFieldChange,
    validateData: (data) => {
      const isValid = validateForm({
        monthlyFixedCost: {
          value: data.monthlyFixedCost,
          rules: { required: true, min: 0 },
          label: "التكاليف الثابتة الشهرية"
        },
        monthlyVariableCostPercent: {
          value: data.monthlyVariableCostPercent,
          rules: { required: true, min: 0, max: 100 },
          label: "نسبة التكاليف المتغيرة"
        },
        monthlyUnits: {
          value: data.monthlyUnits,
          rules: { required: true, min: 1 },
          label: "المبيعات الشهرية المتوقعة"
        },
        initialInvestment: {
          value: data.initialInvestment,
          rules: { required: true, min: 0 },
          label: "الاستثمار الأولي"
        },
        unitPrice: {
          value: data.unitPrice,
          rules: { required: true, min: 0 },
          label: "سعر الوحدة"
        }
      });
      
      return { 
        isValid, 
        errors: Object.values(errors)
      };
    }
  });

  // حساب نسبة اكتمال النموذج
  const completionPercentage = calculateFinancialPlanCompletion(formData);

  // معالجة تقديم النموذج من مكون FinancialInputs
  const handleFinancialInputSubmit = (formData: any) => {
    // تحويل قيم النموذج إلى هيكل FinancialPlan
    const financialPlanData: Partial<FinancialPlan> = {
      monthlyFixedCost: Number(formData.monthlyFixedCost),
      monthlyVariableCostPercent: Number(formData.monthlyVariableCost), // توحيد المسميات
      monthlyUnits: Number(formData.monthlyVolume), // توحيد المسميات
      unitPrice: Number(formData.unitPrice || 0),
      initialInvestment: Number(formData.initialInvestment || 0),
      marketingBudget: Number(formData.marketingBudget || 0)
    };

    onUpdate(financialPlanData);
    if (onFieldChange) {
      onFieldChange();
    }
  };

  // تحضير البيانات الأولية لمكون FinancialInputs
  const mappedInitialData = {
    monthlyFixedCost: formData.monthlyFixedCost,
    monthlyVariableCost: formData.monthlyVariableCostPercent, // توحيد المسميات
    monthlyVolume: formData.monthlyUnits, // توحيد المسميات
    unitPrice: formData.unitPrice || 0,
    initialInvestment: formData.initialInvestment,
    marketingBudget: formData.marketingBudget || 0
  };

  return (
    <Card>
      <FormHeader 
        title="التخطيط المالي"
        completionPercentage={completionPercentage}
        tooltipText="نسبة اكتمال معلومات التخطيط المالي"
      />
      <CardContent>
        <FinancialInputs 
          onSubmit={handleFinancialInputSubmit}
          initialData={mappedInitialData}
        />
      </CardContent>
    </Card>
  );
};
