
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
import { Save, RotateCcw, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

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
  const [saveTimestamp, setSaveTimestamp] = useState<Date | null>(null);
  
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
      setSaveTimestamp(new Date());
    }
  }, [isUpdating, saveAttempted]);

  // Format timestamp to readable format
  const formatTimestamp = (timestamp: Date | null): string => {
    if (!timestamp) return '';
    return new Intl.DateTimeFormat('ar-SA', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(timestamp);
  };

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
    <Card className="animate-fade-in border-primary/10 shadow-md">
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
      
      <CardContent className="space-y-6 pt-6">
        <BusinessDetailsSection 
          data={formData}
          onChange={handleInputChange}
          onNumberChange={handleNumberChange}
        />

        <Separator className="my-6" />
        
        <ContactInfoSection 
          data={formData}
          onChange={handleInputChange}
        />
        
        <div className="flex flex-wrap justify-between items-center pt-6 gap-4">
          <div className="flex items-center space-x-2 rtl:space-x-reverse text-sm text-muted-foreground">
            {saveTimestamp && (
              <div className="flex items-center">
                <Clock className="h-3 w-3 mr-1 rtl:ml-1" />
                <span>آخر حفظ: {formatTimestamp(saveTimestamp)}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={isUpdating}
              className="border-primary/20 hover:border-primary/40 hover:bg-primary/5"
            >
              <RotateCcw className="w-4 h-4 ml-2" />
              إعادة تعيين
            </Button>
            
            <Button
              onClick={onSave}
              disabled={isUpdating || !pendingChanges}
              className={cn(
                pendingChanges ? 'animate-pulse bg-primary hover:bg-primary/90' : '',
                'transition-all duration-300'
              )}
            >
              <Save className="w-4 h-4 ml-2" />
              {isUpdating ? 'جاري الحفظ...' : 'حفظ التغييرات'}
            </Button>
          </div>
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
