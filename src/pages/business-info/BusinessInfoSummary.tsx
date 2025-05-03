
import React from "react";
import { useOutletContext } from "react-router-dom";
import { BusinessInfoSummary as BusinessInfoSummaryComponent } from "@/components/business-info/BusinessInfoSummary";
import { BusinessInformation } from "@/types/business-info";
import { BusinessLoadingState } from "@/components/business-info/layout/BusinessLoadingState";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
  isLoading?: boolean;
}

export default function BusinessInfoSummary() {
  const { businessInfo, updateBusinessInfo, isLoading } = useOutletContext<BusinessInfoContext>();
  
  if (isLoading) {
    return <BusinessLoadingState />;
  }
  
  if (!businessInfo) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>خطأ في تحميل البيانات</AlertTitle>
        <AlertDescription>
          لم يتم العثور على بيانات النشاط التجاري. يرجى الانتقال إلى الصفحة الرئيسية وإعادة المحاولة.
        </AlertDescription>
      </Alert>
    );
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
