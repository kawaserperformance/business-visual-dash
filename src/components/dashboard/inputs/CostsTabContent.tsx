
import React from "react";
import { FormInputField } from "./FormInputField";
import { BusinessParams } from "@/utils/calculationUtils";

interface CostsTabContentProps {
  localParams: BusinessParams;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function CostsTabContent({ localParams, handleInputChange }: CostsTabContentProps) {
  // Create a custom handler specifically for the tax rate field
  const handleTaxRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = parseFloat(e.target.value);
    const decimalValue = inputValue / 100;
    
    // Create a new input element to use instead of manually constructing an event
    const syntheticInput = document.createElement('input');
    syntheticInput.name = e.target.name;
    syntheticInput.value = decimalValue.toString(); // Convert to string as expected by ChangeEvent
    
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
        id="monthlyFixedCost"
        name="monthlyFixedCost"
        label="التكلفة الثابتة الشهرية"
        value={localParams.monthlyFixedCost}
        onChange={handleInputChange}
        min="0"
        helperText="الإيجارات، المرتبات الثابتة، إلخ"
      />
      
      <FormInputField
        id="marketingCosts.advertisingCostPercentage"
        name="marketingCosts.advertisingCostPercentage"
        label="نسبة تكلفة الإعلان من المبيعات"
        value={localParams.marketingCosts.advertisingCostPercentage}
        onChange={handleInputChange}
        min="0"
        max="100"
        step="0.1"
        helperText="النسبة المئوية من المبيعات المخصصة للإعلان"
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
        id="marketingCosts.advertisingTaxRate"
        name="marketingCosts.advertisingTaxRate"
        label="نسبة ضريبة الإعلانات"
        value={localParams.marketingCosts.advertisingTaxRate * 100}
        onChange={handleTaxRateChange} // Use the custom handler for this field
        min="0"
        max="100"
        step="0.1"
        helperText="نسبة الضريبة المطبقة على الإعلانات (كنسبة مئوية)"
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
      
      <FormInputField
        id="initialInvestment"
        name="initialInvestment"
        label="الاستثمار المبدئي"
        value={localParams.initialInvestment || 0}
        onChange={handleInputChange}
        min="0"
        helperText="إجمالي الاستثمار المبدئي للمشروع"
      />
    </div>
  );
}
