
import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { BasicInfoForm } from "@/components/business-info/BasicInfoForm";
import { BusinessInformation } from "@/types/business-info";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
  scheduleAutoSave: () => void;
}

export default function BusinessInfoBasic() {
  const { businessInfo, updateBusinessInfo, scheduleAutoSave } = useOutletContext<BusinessInfoContext>();
  
  // Schedule auto-save whenever this component is mounted
  useEffect(() => {
    scheduleAutoSave();
  }, [scheduleAutoSave]);
  
  if (!businessInfo) {
    return <div>جاري تحميل البيانات...</div>;
  }

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">المعلومات الأساسية</h2>
      <p className="text-muted-foreground mb-6">
        أدخل المعلومات الأساسية عن نشاطك التجاري، هذه البيانات تساعد في بناء جميع التقارير والتحليلات.
      </p>
      <BasicInfoForm 
        basicInfo={businessInfo.basicInfo}
        updateBasicInfo={(data) => updateBusinessInfo('basicInfo', data)}
        onFieldChange={scheduleAutoSave}
      />
    </>
  );
}
