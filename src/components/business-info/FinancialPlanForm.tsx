
import React from "react";
import { FinancialPlan } from "@/types/business-info";
import { Card, CardContent } from "@/components/ui/card";
import { FormHeader } from "./form-sections/FormHeader";
import { FinancialInputs } from "./financial/FinancialInputs";
import { calculateFinancialPlanCompletion } from "./form-utils/financialCalculator";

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
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onUpdate({ [name]: Number(value) });
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  // Calculate completion percentage
  const completionPercentage = calculateFinancialPlanCompletion(data);

  return (
    <Card>
      <FormHeader 
        title="التخطيط المالي"
        completionPercentage={completionPercentage}
        tooltipText="نسبة اكتمال معلومات التخطيط المالي"
      />
      <CardContent>
        <FinancialInputs 
          data={data} 
          onInputChange={handleInputChange} 
        />
      </CardContent>
    </Card>
  );
};
