
import React from "react";
import { useOutletContext } from "react-router-dom";
import { BusinessInfoSummary as BusinessInfoSummaryComponent } from "@/components/business-info/BusinessInfoSummary";
import { BusinessInformation } from "@/types/business-info";
import { BusinessLoadingSkeleton } from "@/components/business-info/layout/BusinessLoadingSkeleton";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
  refreshData: () => Promise<void>;
  isLoading?: boolean;
}

export default function BusinessInfoSummary() {
  const { businessInfo, updateBusinessInfo, isLoading, refreshData } = useOutletContext<BusinessInfoContext>();
  
  if (isLoading) {
    return <BusinessLoadingSkeleton type="summary" />;
  }
  
  if (!businessInfo) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>خطأ في تحميل البيانات</AlertTitle>
        <AlertDescription className="flex flex-col gap-2">
          <p>لم يتم العثور على بيانات النشاط التجاري. يرجى إعادة تحميل البيانات.</p>
          <Button 
            onClick={refreshData}
            variant="outline" 
            size="sm" 
            className="w-fit flex gap-2 items-center mt-2"
          >
            <RefreshCw className="h-4 w-4" />
            إعادة تحميل البيانات
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold mb-6 text-center text-custom-navy">ملخص بيانات النشاط التجاري</h2>
      <BusinessInfoSummaryComponent 
        businessInfo={businessInfo}
        updateBusinessInfo={updateBusinessInfo}
      />
    </motion.div>
  );
}
