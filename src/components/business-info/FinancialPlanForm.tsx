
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
        monthlyVariableCostMargin: {
          value: data.monthlyVariableCostMargin,
          rules: { required: true, min: 0, max: 100 },
          label: "نسبة التكاليف المتغيرة"
        },
        expectedMonthlyUnits: {
          value: data.expectedMonthlyUnits,
          rules: { required: true, min: 1 },
          label: "المبيعات الشهرية المتوقعة"
        },
        initialInvestment: {
          value: data.initialInvestment,
          rules: { required: true, min: 0 },
          label: "الاستثمار الأولي"
        }
      });
      
      return { 
        isValid, 
        errors: Object.values(errors)
      };
    }
  });

  // Get field error helper function
  const getFieldError = (fieldName: string) => {
    return errors[fieldName] || null;
  };

  // Calculate completion percentage
  const completionPercentage = calculateFinancialPlanCompletion(formData);

  return (
    <Card>
      <FormHeader 
        title="التخطيط المالي"
        completionPercentage={completionPercentage}
        tooltipText="نسبة اكتمال معلومات التخطيط المالي"
      />
      <CardContent>
        <FinancialInputs 
          data={formData} 
          onInputChange={handleInputChange}
          getFieldError={getFieldError}
        />
      </CardContent>
    </Card>
  );
};
