
import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { MarketingStrategyForm } from "@/components/business-info/MarketingStrategyForm";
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

export default function BusinessInfoMarketing() {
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
      <h2 className="text-2xl font-bold mb-6">استراتيجية التسويق</h2>
      <p className="text-muted-foreground mb-6">
        أدخل معلومات عن استراتيجية التسويق وقنوات التسويق المختلفة. هذه البيانات تساعد في تحسين توزيع الميزانية.
      </p>
      <MarketingStrategyForm 
        marketingStrategy={businessInfo.marketingStrategy}
        updateMarketingStrategy={(data) => updateBusinessInfo('marketingStrategy', data)}
        onFieldChange={scheduleAutoSave}
      />
    </>
  );
}
