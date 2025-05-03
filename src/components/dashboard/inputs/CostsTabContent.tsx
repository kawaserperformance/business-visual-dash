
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
      
      <FormInputField
        id="marketingCosts.contentProductionCost"
        name="marketingCosts.contentProductionCost"
        label="تكلفة إنتاج المحتوى"
        value={localParams.marketingCosts.contentProductionCost}
        onChange={handleInputChange}
        min="0"
        helperText="تكلفة إعداد المحتوى التسويقي"
      />
      
      <FormInputField
        id="marketingCosts.influencerCost"
        name="marketingCosts.influencerCost"
        label="تكلفة التسويق بالمؤثرين"
        value={localParams.marketingCosts.influencerCost}
        onChange={handleInputChange}
        min="0"
        helperText="تكلفة التعاون مع المؤثرين"
      />
      
      <FormInputField
        id="marketingCosts.marketingTeamCost"
        name="marketingCosts.marketingTeamCost"
        label="تكلفة فريق التسويق"
        value={localParams.marketingCosts.marketingTeamCost}
        onChange={handleInputChange}
        min="0"
        helperText="رواتب ومصاريف فريق التسويق"
      />
    </div>
  );
}
