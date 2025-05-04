
import React from "react";
import { FormInputField } from "@/components/dashboard/inputs/FormInputField";
import { BusinessParams } from "@/utils/calculationUtils";

interface MarketingTabContentProps {
  localParams: BusinessParams;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function MarketingTabContent({ localParams, handleInputChange }: MarketingTabContentProps) {
  // Create a custom handler specifically for the tax rate field that converts percentage to decimal
  const handleTaxRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value) / 100;
    const syntheticEvent = {
      ...e,
      target: {
        ...e.target,
        name: e.target.name,
        value: String(value)
      }
    } as React.ChangeEvent<HTMLInputElement>;
    
    handleInputChange(syntheticEvent);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormInputField
        id="marketingCosts.marketingBudget"
        name="marketingCosts.marketingBudget"
        label="ميزانية التسويق الشهرية"
        value={localParams.marketingCosts.marketingBudget}
        onChange={handleInputChange}
        min="0"
        step="100"
      />
      
      <FormInputField
        id="marketingCosts.advertisingCostPercent"
        name="marketingCosts.advertisingCostPercent"
        label="نسبة تكلفة الإعلانات من الإيرادات (%)"
        value={localParams.marketingCosts.advertisingCostPercent}
        onChange={handleInputChange}
        min="0"
        max="100"
        step="0.1"
      />
      
      <FormInputField
        id="marketingCosts.contentProductionCost"
        name="marketingCosts.contentProductionCost"
        label="تكلفة إنتاج المحتوى الشهرية"
        value={localParams.marketingCosts.contentProductionCost}
        onChange={handleInputChange}
        min="0"
        step="100"
      />
      
      <FormInputField
        id="marketingCosts.influencerCost"
        name="marketingCosts.influencerCost"
        label="تكلفة التسويق بالمؤثرين الشهرية"
        value={localParams.marketingCosts.influencerCost}
        onChange={handleInputChange}
        min="0"
        step="100"
      />
      
      <FormInputField
        id="marketingCosts.marketingTeamCost"
        name="marketingCosts.marketingTeamCost"
        label="تكلفة فريق التسويق الشهرية"
        value={localParams.marketingCosts.marketingTeamCost}
        onChange={handleInputChange}
        min="0"
        step="100"
      />
      
      <FormInputField
        id="marketingCosts.advertisingTaxRate"
        name="marketingCosts.advertisingTaxRate"
        label="معدل ضريبة الإعلانات (%)"
        value={localParams.marketingCosts.advertisingTaxRate * 100}
        onChange={handleTaxRateChange}
        min="0"
        max="100"
        step="0.1"
        helperText="أدخل النسبة المئوية (مثال: 14 تعني 14%)"
      />
    </div>
  );
}
