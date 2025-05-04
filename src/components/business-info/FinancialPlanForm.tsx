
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

  // Calculate completion percentage
  const completionPercentage = calculateFinancialPlanCompletion(formData);

  // Handle the form submission from FinancialInputs
  const handleFinancialInputSubmit = (formData: any) => {
    // Map the input values to the FinancialPlan structure
    const financialPlanData: Partial<FinancialPlan> = {
      monthlyFixedCost: Number(formData.monthlyFixedCost),
      monthlyVariableCostMargin: Number(formData.monthlyVariableCost), // Note: renamed from monthlyVariableCost
      expectedMonthlyUnits: Number(formData.monthlyVolume), // Note: renamed from monthlyVolume
      unitPrice: Number(formData.unitPrice || 0),
      initialInvestment: Number(formData.initialInvestment || 0),
      marketingBudget: Number(formData.marketingBudget || 0)
    };

    onUpdate(financialPlanData);
    if (onFieldChange) {
      onFieldChange();
    }
  };

  // Create initial data mapping for the FinancialInputs component
  const mappedInitialData = {
    monthlyFixedCost: formData.monthlyFixedCost,
    monthlyVariableCost: formData.monthlyVariableCostMargin,
    monthlyVolume: formData.expectedMonthlyUnits,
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
