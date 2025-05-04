
import React, { useEffect, useCallback } from "react";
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
  
  // Memoize the auto-save scheduler to prevent unnecessary re-renders
  const handleFieldChange = useCallback(() => {
    scheduleAutoSave();
  }, [scheduleAutoSave]);
  
  // Schedule auto-save when this component is mounted, but only once
  useEffect(() => {
    // Only schedule if we have business info
    if (businessInfo) {
      console.log("Market info component mounted, scheduling auto-save");
      scheduleAutoSave();
    }
    // Empty dependency array means this runs once on mount
  }, []); 
  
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
        data={businessInfo.marketInfo}
        onUpdate={(data) => updateBusinessInfo('marketInfo', data)}
        onFieldChange={handleFieldChange}
      />
    </>
  );
}
