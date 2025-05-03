
import React from "react";
import { FormInputField } from "./FormInputField";
import { BusinessParams } from "@/utils/calculationUtils";

interface MarketingTabContentProps {
  localParams: BusinessParams;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function MarketingTabContent({ localParams, handleInputChange }: MarketingTabContentProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormInputField
        id="marketingCosts.advertisingCostPercentage"
        name="marketingCosts.advertisingCostPercentage"
        label="نسبة الإعلانات من المبيعات (%)"
        value={localParams.marketingCosts.advertisingCostPercentage}
        onChange={handleInputChange}
        min="0"
        helperText="النسبة المئوية من المبيعات (مثال: 10 تعني 10%)"
      />
      
      <FormInputField
        id="marketingCosts.advertisingTaxRate"
        name="marketingCosts.advertisingTaxRate"
        label="معدل ضريبة الإعلانات"
        value={localParams.marketingCosts.advertisingTaxRate}
        onChange={handleInputChange}
        min="0"
        max="1"
        step="0.01"
        helperText="قيمة بين 0 و 1 (مثال: 0.14 تعني 14%)"
      />
      
      <FormInputField
        id="marketingCosts.contentProductionCost"
        name="marketingCosts.contentProductionCost"
        label="تكلفة إنتاج المحتوى"
        value={localParams.marketingCosts.contentProductionCost}
        onChange={handleInputChange}
        min="0"
      />
      
      <FormInputField
        id="marketingCosts.influencerCost"
        name="marketingCosts.influencerCost"
        label="تكلفة المؤثرين"
        value={localParams.marketingCosts.influencerCost}
        onChange={handleInputChange}
        min="0"
      />
      
      <FormInputField
        id="marketingCosts.marketingTeamCost"
        name="marketingCosts.marketingTeamCost"
        label="تكاليف تشغيل فريق التسويق"
        value={localParams.marketingCosts.marketingTeamCost}
        onChange={handleInputChange}
        min="0"
      />
    </div>
  );
}
