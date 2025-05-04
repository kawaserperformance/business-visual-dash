
import React from "react";
import { FormInputField } from "./FormInputField";
import { BusinessParams } from "@/utils/calculationUtils";

interface MarketingTabContentProps {
  localParams: BusinessParams;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function MarketingTabContent({ localParams, handleInputChange }: MarketingTabContentProps) {
  // Create a custom handler specifically for the tax rate field
  const handleTaxRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = parseFloat(e.target.value);
    const decimalValue = inputValue / 100;
    
    // Create a new synthetic input element
    const syntheticInput = document.createElement('input');
    syntheticInput.name = e.target.name;
    syntheticInput.value = decimalValue.toString();
    
    // Construct a proper ChangeEvent with the synthetic input
    const syntheticEvent = {
      ...e,
      target: syntheticInput
    } as React.ChangeEvent<HTMLInputElement>;
    
    // Pass the properly typed event to the parent handler
    handleInputChange(syntheticEvent);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <FormInputField
        id="marketingCosts.advertisingCostPercent"
        name="marketingCosts.advertisingCostPercent"
        label="نسبة الإعلانات من المبيعات (%)"
        value={localParams.marketingCosts.advertisingCostPercent}
        onChange={handleInputChange}
        min="0"
        helperText="النسبة المئوية من المبيعات (مثال: 10 تعني 10%)"
      />
      
      <FormInputField
        id="marketingCosts.advertisingTaxRate"
        name="marketingCosts.advertisingTaxRate"
        label="معدل ضريبة الإعلانات (%)"
        value={localParams.marketingCosts.advertisingTaxRate * 100}
        onChange={handleTaxRateChange} // Use the custom handler for this field
        min="0"
        max="100"
        step="0.1"
        helperText="قيمة بين 0 و 100 (مثال: 14 تعني 14%)"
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
