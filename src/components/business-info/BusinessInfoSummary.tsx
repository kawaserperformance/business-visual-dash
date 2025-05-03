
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
import { AlertCircle } from "lucide-react";

interface BusinessInfoSummaryProps {
  businessInfo: BusinessInformation;
  updateBusinessInfo?: (field: keyof BusinessInformation, data: any) => Promise<void>;
}

export const BusinessInfoSummary: React.FC<BusinessInfoSummaryProps> = ({ businessInfo }) => {
  const { getDataRelationships } = useBusinessContext();
  
  // التحقق من وجود بيانات النشاط التجاري
  if (!businessInfo) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>خطأ في تحميل البيانات</AlertTitle>
        <AlertDescription>
          لم يتم العثور على بيانات النشاط التجاري. يرجى المحاولة مرة أخرى.
        </AlertDescription>
      </Alert>
    );
  }
  
  const relationships = getDataRelationships();

  return (
    <div className="space-y-6">
      <BusinessOverview basicInfo={businessInfo.basicInfo || {}} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SectionCard
          section="productsServices"
          title="المنتجات والخدمات"
          icon={<ProductsServicesSummary productsServices={businessInfo.productsServices || {}} />}
          content={null}
          relationships={relationships}
        />
        
        <SectionCard
          section="marketInfo"
          title="بيانات السوق"
          icon={<MarketInfoSummary marketInfo={businessInfo.marketInfo || {}} />}
          content={null}
          relationships={relationships}
        />
        
        <SectionCard
          section="marketingStrategy"
          title="استراتيجية التسويق"
          icon={<MarketingStrategySummary marketingStrategy={businessInfo.marketingStrategy || {}} />}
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
