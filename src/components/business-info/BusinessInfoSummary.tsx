
import React from "react";
import { BusinessInformation } from "@/types/business-info";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessOverview } from "./summary/BusinessOverview";
import { SectionCard } from "./summary/SectionCard";
import { ProductsServicesSummary } from "./summary/ProductsServicesSummary";
import { MarketInfoSummary } from "./summary/MarketInfoSummary";
import { MarketingStrategySummary } from "./summary/MarketingStrategySummary";
import { FinancialPlanSummary } from "./summary/FinancialPlanSummary";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BusinessInfoSummaryProps {
  businessInfo: BusinessInformation;
  updateBusinessInfo?: (field: keyof BusinessInformation, data: any) => Promise<void>;
}

export const BusinessInfoSummary: React.FC<BusinessInfoSummaryProps> = ({ businessInfo, updateBusinessInfo }) => {
  const { getDataRelationships, refreshData, isLoading } = useBusinessContext();
  
  console.log("Business Info in Summary Component:", businessInfo); // إضافة للتشخيص
  
  // التحقق من وجود بيانات النشاط التجاري
  if (!businessInfo || !businessInfo.basicInfo) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>خطأ في تحميل البيانات</AlertTitle>
        <AlertDescription className="mt-2">
          لم يتم العثور على بيانات النشاط التجاري. يرجى المحاولة مرة أخرى.
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2"
            disabled={isLoading}
            onClick={refreshData}>
            <RefreshCw className={`ml-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            إعادة تحميل البيانات
          </Button>
        </AlertDescription>
      </Alert>
    );
  }
  
  const relationships = getDataRelationships();

  return (
    <div className="space-y-6">
      <BusinessOverview basicInfo={businessInfo.basicInfo} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SectionCard
          section="productsServices"
          title="المنتجات والخدمات"
          icon={<ProductsServicesSummary productsServices={businessInfo.productsServices} />}
          content={null}
          relationships={relationships}
        />
        
        <SectionCard
          section="marketInfo"
          title="بيانات السوق"
          icon={<MarketInfoSummary marketInfo={businessInfo.marketInfo} />}
          content={null}
          relationships={relationships}
        />
        
        <SectionCard
          section="marketingStrategy"
          title="استراتيجية التسويق"
          icon={<MarketingStrategySummary marketingStrategy={businessInfo.marketingStrategy} />}
          content={null}
          relationships={relationships}
        />
      </div>

      <SectionCard
        section="financialPlan"
        title="ملخص التخطيط المالي"
        icon={<FinancialPlanSummary businessInfo={businessInfo} />}
        content={null}
        relationships={relationships}
      />
    </div>
  );
};
