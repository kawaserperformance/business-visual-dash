
import React, { useState, useEffect } from "react";
import { BasicInfo } from "@/types/business-info";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { FormHeader } from "./form-sections/FormHeader";
import { BusinessDetailsSection } from "./form-sections/BusinessDetailsSection";
import { ContactInfoSection } from "./form-sections/ContactInfoSection";
import { calculateBasicInfoCompletion } from "./form-utils/completionCalculator";
import { useBusinessForm } from "@/hooks/business/useBusinessForm";
import { Button } from "@/components/ui/button";
import { Save, RotateCcw, AlertCircle, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";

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
  const [showDebug, setShowDebug] = useState(false);
  const [saveAttempted, setSaveAttempted] = useState(false);
  const [lastSaveStatus, setLastSaveStatus] = useState<'success' | 'error' | null>(null);
  
  // Add debug mode to track form changes
  const { 
    formData, 
    handleInputChange, 
    handleNumberChange, 
    handleSubmit,
    resetForm,
    pendingChanges
  } = useBusinessForm<BasicInfo>({
    initialData: data,
    onUpdate,
    onFieldChange,
    debugMode: showDebug
  });
  
  // Calculate completion percentage
  const completionPercentage = calculateBasicInfoCompletion(formData);

  // Monitor save status
  useEffect(() => {
    if (saveAttempted && !isUpdating) {
      setLastSaveStatus('success');
      setSaveAttempted(false);
    }
  }, [isUpdating, saveAttempted]);

  // Handle save with visual feedback
  const onSave = () => {
    setSaveAttempted(true);
    try {
      const result = handleSubmit();
      if (!result) {
        setLastSaveStatus('error');
      } else {
        toast.success("تم حفظ المعلومات الأساسية", {
          description: "تم تطبيق التغييرات بنجاح",
          icon: <CheckCircle2 className="h-4 w-4" />
        });
      }
    } catch (error) {
      console.error("Error during save:", error);
      setLastSaveStatus('error');
      toast.error("حدث خطأ أثناء حفظ البيانات");
    }
  };

  return (
    <Card className="animate-fade-in">
      <FormHeader 
        title="المعلومات الأساسية للنشاط التجاري"
        completionPercentage={completionPercentage}
      />
      
      {!isOnline && (
        <Alert variant="warning" className="mx-6 mt-2">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            أنت حالياً غير متصل بالإنترنت. سيتم حفظ التغييرات محلياً فقط حتى استعادة الاتصال.
          </AlertDescription>
        </Alert>
      )}
      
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
        
        <div className="flex justify-between items-center pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={resetForm}
            disabled={isUpdating}
          >
            <RotateCcw className="w-4 h-4 ml-2" />
            إعادة تعيين
          </Button>
          
          <Button
            onClick={onSave}
            disabled={isUpdating || !pendingChanges}
            className={`${pendingChanges ? 'animate-pulse' : ''}`}
          >
            <Save className="w-4 h-4 ml-2" />
            {isUpdating ? 'جاري الحفظ...' : 'حفظ التغييرات'}
          </Button>
        </div>
        
        {showDebug && (
          <div className="mt-4 p-2 bg-slate-50 rounded-md text-xs">
            <div>Debug mode: ON</div>
            <div>Completion: {completionPercentage}%</div>
            <div>Pending changes: {pendingChanges ? 'YES' : 'NO'}</div>
            <div>Online status: {isOnline ? 'Online' : 'Offline'}</div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
