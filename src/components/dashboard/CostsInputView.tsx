
import React from "react";
import { InputForm } from "@/components/dashboard/InputForm";
import { BusinessParams } from "@/utils/calculationUtils";

interface CostsInputViewProps {
  businessParams: BusinessParams;
  onUpdateParams: (params: BusinessParams) => void;
}

export function CostsInputView({ businessParams, onUpdateParams }: CostsInputViewProps) {
  return (
    <InputForm 
      businessParams={businessParams} 
      onUpdateParams={onUpdateParams}
    />
  );
}
