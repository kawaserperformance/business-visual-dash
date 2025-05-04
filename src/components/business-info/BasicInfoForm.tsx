
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FormHeader } from "./form-sections/FormHeader";
import { BusinessDetailsSection } from "./form-sections/BusinessDetailsSection";
import { ContactInfoSection } from "./form-sections/ContactInfoSection";
import { calculateBasicInfoCompletion } from "./form-utils/completionCalculator";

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
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith("contactInfo.")) {
      const field = name.split(".")[1];
      onUpdate({
        contactInfo: {
          ...data.contactInfo,
          [field]: value
        }
      });
    } else {
      onUpdate({ [name]: value });
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  };
  
  const handleNumberChange = (field: string, value: number) => {
    onUpdate({ [field]: value });
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  // Calculate completion percentage
  const completionPercentage = calculateBasicInfoCompletion(data);

  return (
    <Card className="animate-fade-in">
      <FormHeader 
        title="المعلومات الأساسية للنشاط التجاري"
        completionPercentage={completionPercentage}
      />
      
      <CardContent className="space-y-6 pt-4">
        <BusinessDetailsSection 
          data={data}
          onChange={handleChange}
          onNumberChange={handleNumberChange}
        />

        <Separator className="my-4" />
        
        <ContactInfoSection 
          data={data}
          onChange={handleChange}
        />
      </CardContent>
    </Card>
  );
};
