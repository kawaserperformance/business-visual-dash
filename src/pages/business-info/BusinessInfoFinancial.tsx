
import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { FinancialPlanForm } from "@/components/business-info/FinancialPlanForm";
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

export default function BusinessInfoFinancial() {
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
      <h2 className="text-2xl font-bold mb-6">التخطيط المالي</h2>
      <p className="text-muted-foreground mb-6">
        أدخل البيانات المالية للنشاط التجاري. هذه المعلومات أساسية لتحليلات نقطة التعادل وتوقعات الأرباح.
      </p>
      <FinancialPlanForm 
        financialPlan={businessInfo.financialPlan}
        updateFinancialPlan={(data) => updateBusinessInfo('financialPlan', data)}
        onFieldChange={scheduleAutoSave}
      />
    </>
  );
}
