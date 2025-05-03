
import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { MarketInfoForm } from "@/components/business-info/MarketInfoForm";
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

export default function BusinessInfoMarket() {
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
      <h2 className="text-2xl font-bold mb-6">بيانات السوق</h2>
      <p className="text-muted-foreground mb-6">
        أدخل معلومات عن السوق المستهدف والمنافسين. هذه البيانات تساعد في تحليل الفرص وتحسين استراتيجية التسويق.
      </p>
      <MarketInfoForm 
        marketInfo={businessInfo.marketInfo}
        updateMarketInfo={(data) => updateBusinessInfo('marketInfo', data)}
        onFieldChange={scheduleAutoSave}
      />
    </>
  );
}
