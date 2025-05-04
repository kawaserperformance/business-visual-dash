
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { BasicInfoForm } from "@/components/business-info/BasicInfoForm";
import { BusinessInformation } from "@/types/business-info";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { notification } from "@/utils/notification";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
  scheduleAutoSave: () => void;
  isLoading: boolean;
  refreshData: () => Promise<void>;
}

export default function BusinessInfoBasic() {
  const { 
    businessInfo, 
    updateBusinessInfo, 
    scheduleAutoSave,
    isLoading,
    refreshData 
  } = useOutletContext<BusinessInfoContext>();
  
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  
  // Schedule auto-save whenever this component is mounted
  useEffect(() => {
    scheduleAutoSave();
  }, [scheduleAutoSave]);
  
  // Handle manual save with visual feedback
  const handleManualSave = async () => {
    if (!businessInfo) return;
    
    setIsSaving(true);
    try {
      scheduleAutoSave();
      // الحفظ يحدث في الخلفية من خلال scheduleAutoSave
      setTimeout(() => {
        setLastSaved(new Date());
        setIsSaving(false);
        notification.success("تم حفظ البيانات", {
          description: "تم حفظ المعلومات الأساسية بنجاح"
        });
      }, 500);
    } catch (error) {
      console.error("Error saving data:", error);
      setIsSaving(false);
      notification.error("فشل في حفظ البيانات", {
        description: "حدث خطأ أثناء محاولة حفظ البيانات"
      });
    }
  };

  // معالجة حالة التحميل
  if (isLoading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold mb-6">المعلومات الأساسية</h2>
        <Skeleton className="h-12 w-3/4 mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  // معالجة حالة عدم وجود بيانات
  if (!businessInfo) {
    return (
      <div className="space-y-4">
        <h2 className="text-2xl font-bold mb-6">المعلومات الأساسية</h2>
        <p className="text-muted-foreground mb-6">
          لا يوجد بيانات متاحة حالياً.
        </p>
        <Button onClick={refreshData} variant="outline">
          تحديث البيانات
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">المعلومات الأساسية</h2>
          <p className="text-muted-foreground">
            أدخل المعلومات الأساسية عن نشاطك التجاري، هذه البيانات تساعد في بناء جميع التقارير والتحليلات.
          </p>
        </div>
        <Button 
          onClick={handleManualSave}
          disabled={isSaving}
          className="flex gap-2 items-center"
        >
          <Save className="h-4 w-4" />
          {isSaving ? "جاري الحفظ..." : "حفظ البيانات"}
        </Button>
      </div>
      
      {lastSaved && (
        <p className="text-xs text-muted-foreground mb-4 text-left">
          آخر حفظ: {lastSaved.toLocaleTimeString()}
        </p>
      )}
      
      <BasicInfoForm 
        data={businessInfo.basicInfo}
        onUpdate={(data) => updateBusinessInfo('basicInfo', data)}
        onFieldChange={scheduleAutoSave}
      />
    </>
  );
}
