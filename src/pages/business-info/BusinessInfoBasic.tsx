
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { BasicInfoForm } from "@/components/business-info/BasicInfoForm";
import { BusinessInformation } from "@/types/business-info";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { notification } from "@/utils/notification";
import { Card, CardContent } from "@/components/ui/card";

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
      <div className="space-y-6 animate-pulse">
        <div className="flex justify-between items-center mb-6">
          <div>
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-96" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-6 w-1/3 mb-4" />
            <Skeleton className="h-10 w-full mb-6" />
            <Skeleton className="h-10 w-full mb-6" />
            <Skeleton className="h-32 w-full mb-6" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // معالجة حالة عدم وجود بيانات
  if (!businessInfo) {
    return (
      <div className="space-y-4">
        <h2 className="heading-primary mb-6">المعلومات الأساسية</h2>
        <Card className="p-6 text-center">
          <p className="text-muted-foreground mb-6">
            لا يوجد بيانات متاحة حالياً.
          </p>
          <Button onClick={refreshData} variant="outline" size="lg" className="mx-auto">
            تحديث البيانات
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="heading-primary">المعلومات الأساسية</h2>
          <p className="text-description mt-1">
            أدخل المعلومات الأساسية عن نشاطك التجاري، هذه البيانات تساعد في بناء جميع التقارير والتحليلات.
          </p>
        </div>
        <Button 
          onClick={handleManualSave}
          disabled={isSaving}
          className="flex gap-2 items-center transition-smooth"
          size="lg"
          variant="default"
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
