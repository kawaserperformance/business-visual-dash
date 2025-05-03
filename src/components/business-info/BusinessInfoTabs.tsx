
import React from "react";
import { 
  Tabs, TabsContent, TabsList, TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Building, 
  ShoppingBag, 
  Users, 
  LineChart, 
  BarChart2 
} from "lucide-react";
import { BusinessInformation } from "@/types/business-info";
import { BasicInfoForm } from "@/components/business-info/BasicInfoForm";
import { ProductsServicesForm } from "@/components/business-info/ProductsServicesForm";
import { MarketInfoForm } from "@/components/business-info/MarketInfoForm";
import { FinancialPlanForm } from "@/components/business-info/FinancialPlanForm";
import { MarketingStrategyForm } from "@/components/business-info/MarketingStrategyForm";
import { BusinessInfoSummary } from "@/components/business-info/BusinessInfoSummary";

interface BusinessInfoTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  businessInfo: BusinessInformation;
  updateBusinessInfo: (section: keyof BusinessInformation, data: any) => void;
}

export const BusinessInfoTabs: React.FC<BusinessInfoTabsProps> = ({
  activeTab,
  setActiveTab,
  businessInfo,
  updateBusinessInfo
}) => {
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList className="grid grid-cols-6 gap-2">
        <TabsTrigger value="summary">الملخص</TabsTrigger>
        <TabsTrigger value="basic-info">
          <Building className="ml-2 h-4 w-4" />
          معلومات أساسية
        </TabsTrigger>
        <TabsTrigger value="products-services">
          <ShoppingBag className="ml-2 h-4 w-4" />
          المنتجات والخدمات
        </TabsTrigger>
        <TabsTrigger value="market-info">
          <Users className="ml-2 h-4 w-4" />
          بيانات السوق
        </TabsTrigger>
        <TabsTrigger value="financial-plan">
          <LineChart className="ml-2 h-4 w-4" />
          التخطيط المالي
        </TabsTrigger>
        <TabsTrigger value="marketing-strategy">
          <BarChart2 className="ml-2 h-4 w-4" />
          استراتيجية التسويق
        </TabsTrigger>
      </TabsList>

      <TabsContent value="summary" className="space-y-4">
        <BusinessInfoSummary businessInfo={businessInfo} />
      </TabsContent>

      <TabsContent value="basic-info">
        <BasicInfoForm 
          data={businessInfo.basicInfo} 
          onUpdate={(data) => updateBusinessInfo('basicInfo', data)}
        />
      </TabsContent>

      <TabsContent value="products-services">
        <ProductsServicesForm 
          data={businessInfo.productsServices} 
          onUpdate={(data) => updateBusinessInfo('productsServices', data)}
        />
      </TabsContent>

      <TabsContent value="market-info">
        <MarketInfoForm 
          data={businessInfo.marketInfo} 
          onUpdate={(data) => updateBusinessInfo('marketInfo', data)}
        />
      </TabsContent>

      <TabsContent value="financial-plan">
        <FinancialPlanForm 
          data={businessInfo.financialPlan} 
          onUpdate={(data) => updateBusinessInfo('financialPlan', data)}
        />
      </TabsContent>

      <TabsContent value="marketing-strategy">
        <MarketingStrategyForm 
          data={businessInfo.marketingStrategy} 
          onUpdate={(data) => updateBusinessInfo('marketingStrategy', data)}
        />
      </TabsContent>
    </Tabs>
  );
};
