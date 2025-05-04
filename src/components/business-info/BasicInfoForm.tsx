
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FormHeader } from "./form-sections/FormHeader";
import { BusinessDetailsSection } from "./form-sections/BusinessDetailsSection";
import { ContactInfoSection } from "./form-sections/ContactInfoSection";
import { calculateBasicInfoCompletion } from "./form-utils/completionCalculator";
import { useBusinessForm } from "@/hooks/business/useBusinessForm";

interface BasicInfoFormProps {
  data: BasicInfo;
  onUpdate: (data: Partial<BasicInfo>) => void;
  onFieldChange?: () => void;
}

export const BasicInfoForm: React.FC<BasicInfoFormProps> = ({ 
  data, 
  onUpdate, 
  onFieldChange 
}) => {
  const { formData, handleInputChange, handleNumberChange } = useBusinessForm<BasicInfo>({
    initialData: data,
    onUpdate,
    onFieldChange
  });
  
  // Calculate completion percentage
  const completionPercentage = calculateBasicInfoCompletion(formData);

  return (
    <Card className="animate-fade-in">
      <FormHeader 
        title="المعلومات الأساسية للنشاط التجاري"
        completionPercentage={completionPercentage}
      />
      
      <CardContent className="space-y-6 pt-4">
        <BusinessDetailsSection 
          data={formData}
          onChange={handleInputChange}
          onNumberChange={handleNumberChange}
        />

        <Separator className="my-4" />
        
        <ContactInfoSection 
          data={formData}
          onChange={handleInputChange}
        />
      </CardContent>
    </Card>
  );
};
