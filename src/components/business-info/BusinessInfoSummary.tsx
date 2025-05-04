
import React, { useMemo } from "react";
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
import { BusinessLoadingSkeleton } from "./layout/BusinessLoadingSkeleton";
import { motion } from "framer-motion";

interface BusinessInfoSummaryProps {
  businessInfo: BusinessInformation;
  updateBusinessInfo?: (field: keyof BusinessInformation, data: any) => Promise<void>;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const BusinessInfoSummary: React.FC<BusinessInfoSummaryProps> = React.memo(({ businessInfo, updateBusinessInfo }) => {
  const { getDataRelationships, refreshData, isLoading } = useBusinessContext();
  
  // استخدام useMemo لتخزين العلاقات بين البيانات وتجنب إعادة الحساب غير الضروري
  const relationships = useMemo(() => getDataRelationships(), [getDataRelationships]);
  
  // التحقق من وجود بيانات النشاط التجاري
  if (isLoading) {
    return <BusinessLoadingSkeleton type="summary" />;
  }
  
  if (!businessInfo || !businessInfo.basicInfo) {
    return (
      <Alert variant="destructive" className="mb-6 bg-white dark:bg-card border border-red-100 shadow-lg">
        <AlertCircle className="h-4 w-4 text-destructive" />
        <AlertTitle className="text-lg font-semibold">خطأ في تحميل البيانات</AlertTitle>
        <AlertDescription className="mt-2 flex flex-col gap-2">
          <p>لم يتم العثور على بيانات النشاط التجاري. يرجى المحاولة مرة أخرى.</p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-2 w-fit hover:bg-primary/10 hover:text-primary transition-colors"
            disabled={isLoading}
            onClick={refreshData}>
            <RefreshCw className={`ml-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            إعادة تحميل البيانات
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <motion.div 
      className="space-y-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={item}>
        <BusinessOverview basicInfo={businessInfo.basicInfo} />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div variants={item}>
          <SectionCard
            section="productsServices"
            title="المنتجات والخدمات"
            icon={<ProductsServicesSummary productsServices={businessInfo.productsServices} />}
            content={null}
            relationships={relationships}
          />
        </motion.div>
        
        <motion.div variants={item}>
          <SectionCard
            section="marketInfo"
            title="بيانات السوق"
            icon={<MarketInfoSummary marketInfo={businessInfo.marketInfo} />}
            content={null}
            relationships={relationships}
          />
        </motion.div>
        
        <motion.div variants={item}>
          <SectionCard
            section="marketingStrategy"
            title="استراتيجية التسويق"
            icon={<MarketingStrategySummary marketingStrategy={businessInfo.marketingStrategy} />}
            content={null}
            relationships={relationships}
          />
        </motion.div>
      </div>

      <motion.div variants={item}>
        <SectionCard
          section="financialPlan"
          title="ملخص التخطيط المالي"
          icon={<FinancialPlanSummary businessInfo={businessInfo} />}
          content={null}
          relationships={relationships}
        />
      </motion.div>
    </motion.div>
  );
});

// إضافة اسم العرض للمكون لتسهيل التصحيح
BusinessInfoSummary.displayName = "BusinessInfoSummary";
