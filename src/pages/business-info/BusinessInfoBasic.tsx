
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { BasicInfoForm } from "@/components/business-info/BasicInfoForm";
import { BusinessInformation } from "@/types/business-info";
import { RefreshCw } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
  scheduleAutoSave: () => void;
  isLoading?: boolean;
  isOnline?: boolean;
  refreshData?: () => Promise<void>;
  hasPendingChanges?: boolean;
}

export default function BusinessInfoBasic() {
  const { 
    businessInfo, 
    updateBusinessInfo, 
    scheduleAutoSave, 
    isLoading, 
    refreshData,
    isOnline = true,
    hasPendingChanges = false
  } = useOutletContext<BusinessInfoContext>();
  
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Schedule auto-save whenever this component is mounted
  useEffect(() => {
    scheduleAutoSave();
  }, [scheduleAutoSave]);
  
  // Enhanced updateBusinessInfo with loading state
  const handleUpdateBusinessInfo = async (data: any) => {
    try {
      setIsUpdating(true);
      console.log("Updating basic info:", data);
      await updateBusinessInfo('basicInfo', data);
      scheduleAutoSave();
    } finally {
      setTimeout(() => setIsUpdating(false), 500); // Add small delay for better UX
    }
  };
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center p-8">
        <RefreshCw className="h-6 w-6 animate-spin text-primary" />
        <span className="mr-2">جاري تحميل البيانات...</span>
      </div>
    );
  }
  
  if (!businessInfo) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertTitle>خطأ في تحميل البيانات</AlertTitle>
        <AlertDescription className="mt-2">
          لم يتم العثور على بيانات النشاط التجاري. يرجى المحاولة مرة أخرى.
          {refreshData && (
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-2"
              onClick={() => refreshData()}>
              <RefreshCw className="ml-2 h-4 w-4" />
              إعادة تحميل البيانات
            </Button>
          )}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">المعلومات الأساسية</h2>
      <p className="text-muted-foreground mb-6">
        أدخل المعلومات الأساسية للنشاط التجاري. هذه المعلومات ضرورية لتحليل نموذج العمل وإصدار التقارير الدقيقة.
      </p>
      <BasicInfoForm 
        data={businessInfo.basicInfo}
        onUpdate={handleUpdateBusinessInfo}
        onFieldChange={scheduleAutoSave}
        isOnline={isOnline}
        isUpdating={isUpdating}
      />
    </>
  );
}
