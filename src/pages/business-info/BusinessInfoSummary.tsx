
import React from "react";
import { useOutletContext } from "react-router-dom";
import { BusinessInfoSummary as BusinessInfoSummaryComponent } from "@/components/business-info/BusinessInfoSummary";
import { BusinessInformation } from "@/types/business-info";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
}

export default function BusinessInfoSummary() {
  const { businessInfo, updateBusinessInfo, completionData } = useOutletContext<BusinessInfoContext>();
  
  if (!businessInfo) {
    return <div>جاري تحميل البيانات...</div>;
  }

  return (
    <>
      <h2 className="text-2xl font-bold mb-6 text-center">ملخص بيانات النشاط التجاري</h2>
      <BusinessInfoSummaryComponent 
        businessInfo={businessInfo}
        updateBusinessInfo={updateBusinessInfo}
      />
    </>
  );
}
