
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { CardContent } from "@/components/ui/card";
import { FormInputField } from "@/components/dashboard/inputs/FormInputField";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormHeader } from "./form-sections/FormHeader";
import { calculateBasicInfoCompletion } from "./form-utils/basicInfoCalculator";
import { useBusinessForm } from "@/hooks/business/useBusinessForm";

interface BasicInfoFormProps {
  data: BasicInfo;
  onUpdate: (data: Partial<BasicInfo>) => void;
  onFieldChange?: () => void;
  isOnline?: boolean;
  isUpdating?: boolean;
}

export const BasicInfoForm: React.FC<BasicInfoFormProps> = ({ 
  data, 
  onUpdate, 
  onFieldChange,
  isOnline = true,
  isUpdating = false
}) => {
  const { formData, updateField } = useBusinessForm<BasicInfo>({
    initialData: data,
    onUpdate,
    onFieldChange
  });
  
  // Update function to handle the onFieldChange callback
  const handleUpdate = (updateData: Partial<BasicInfo>) => {
    onUpdate(updateData);
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  // Calculate completion percentage
  const completionPercentage = calculateBasicInfoCompletion(formData);

  return (
    <>
      <FormHeader 
        title="المعلومات الأساسية" 
        completionPercentage={completionPercentage}
        tooltipText="نسبة اكتمال معلومات النشاط الأساسية"
      />
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInputField
            id="businessName"
            name="businessName"
            label="اسم النشاط التجاري"
            value={formData.businessName || ""}
            onChange={(e) => updateField('businessName', e.target.value)}
          />
          
          <FormInputField
            id="industry"
            name="industry"
            label="نوع الصناعة"
            value={formData.industry || ""}
            onChange={(e) => updateField('industry', e.target.value)}
          />
          
          <FormInputField
            id="businessType"
            name="businessType"
            label="نوع العمل"
            value={formData.businessType || ""}
            onChange={(e) => updateField('businessType', e.target.value)}
          />
          
          <FormInputField
            id="location"
            name="location"
            label="الموقع"
            value={formData.location || ""}
            onChange={(e) => updateField('location', e.target.value)}
          />

          <div>
            <Label htmlFor="foundedYear">سنة التأسيس</Label>
            <Input
              type="number"
              id="foundedYear"
              name="foundedYear"
              value={formData.foundedYear || ""}
              onChange={(e) => updateField('foundedYear', e.target.value)}
              className="text-left"
              dir="ltr"
            />
          </div>
        </div>
        
        <div>
          <Label htmlFor="description">وصف النشاط التجاري</Label>
          <Textarea
            id="description"
            name="description"
            value={formData.description || ""}
            onChange={(e) => updateField('description', e.target.value)}
            className="resize-none"
          />
        </div>
      </CardContent>
    </>
  );
};
