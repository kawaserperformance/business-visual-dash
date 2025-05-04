
import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ChartSkeleton } from "@/components/ui/lazy-load";
import { BusinessInformation } from "@/types/business-info";

interface BusinessTabContentProps {
  activeTab: string;
  businessInfo: BusinessInformation;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
}

// Lazy load all form components
const BasicInfoForm = lazy(() => import("@/components/business-info/BasicInfoForm").then(module => ({ default: module.BasicInfoForm })));
const ProductsServicesForm = lazy(() => import("@/components/business-info/ProductsServicesForm").then(module => ({ default: module.ProductsServicesForm })));
const MarketInfoForm = lazy(() => import("@/components/business-info/MarketInfoForm").then(module => ({ default: module.MarketInfoForm })));
const FinancialPlanForm = lazy(() => import("@/components/business-info/FinancialPlanForm").then(module => ({ default: module.FinancialPlanForm })));
const MarketingStrategyForm = lazy(() => import("@/components/business-info/MarketingStrategyForm").then(module => ({ default: module.MarketingStrategyForm })));

export const BusinessTabContent = ({ activeTab, businessInfo, updateBusinessInfo }: BusinessTabContentProps) => {
  const renderTabContent = () => {
    switch (activeTab) {
      case "basic-info":
        return (
          <Suspense fallback={<ChartSkeleton height="450px" />}>
            <BasicInfoForm
              data={businessInfo.basicInfo}
              onUpdate={(data) => updateBusinessInfo('basicInfo', data)}
            />
          </Suspense>
        );
      case "products-services":
        return (
          <Suspense fallback={<ChartSkeleton height="450px" />}>
            <ProductsServicesForm
              data={businessInfo.productsServices}
              onUpdate={(data) => updateBusinessInfo('productsServices', data)}
            />
          </Suspense>
        );
      case "market-info":
        return (
          <Suspense fallback={<ChartSkeleton height="450px" />}>
            <MarketInfoForm
              data={businessInfo.marketInfo}
              onUpdate={(data) => updateBusinessInfo('marketInfo', data)}
            />
          </Suspense>
        );
      case "financial-plan":
        return (
          <Suspense fallback={<ChartSkeleton height="450px" />}>
            <FinancialPlanForm
              data={businessInfo.financialPlan}
              onUpdate={(data) => updateBusinessInfo('financialPlan', data)}
            />
          </Suspense>
        );
      case "marketing-strategy":
        return (
          <Suspense fallback={<ChartSkeleton height="450px" />}>
            <MarketingStrategyForm
              data={businessInfo.marketingStrategy}
              onUpdate={(data) => updateBusinessInfo('marketingStrategy', data)}
            />
          </Suspense>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
      {renderTabContent()}
    </motion.div>
  );
};
