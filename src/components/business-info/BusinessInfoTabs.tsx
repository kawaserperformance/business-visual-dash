
import React, { useMemo, useState } from "react";
import { 
  Tabs, TabsContent, TabsList, TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Building, 
  ShoppingBag, 
  Users, 
  LineChart, 
  BarChart2,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal
} from "lucide-react";
import { BusinessInformation } from "@/types/business-info";
import { BasicInfoForm } from "@/components/business-info/BasicInfoForm";
import { ProductsServicesForm } from "@/components/business-info/ProductsServicesForm";
import { MarketInfoForm } from "@/components/business-info/MarketInfoForm";
import { FinancialPlanForm } from "@/components/business-info/FinancialPlanForm";
import { MarketingStrategyForm } from "@/components/business-info/MarketingStrategyForm";
import { BusinessInfoSummary } from "@/components/business-info/BusinessInfoSummary";
import { TabNavigation } from "./TabNavigation";
import { Card, CardContent } from "@/components/ui/card";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface BusinessInfoTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  businessInfo: BusinessInformation;
  updateBusinessInfo: (section: keyof BusinessInformation, data: any) => void;
}

// تعريف ترتيب التبويبات للتنقل بينها
const TABS_ORDER = [
  "summary",
  "basic-info",
  "products-services",
  "market-info",
  "financial-plan",
  "marketing-strategy"
];

// تعريف أسماء التبويبات بالعربية
const TABS_LABELS = {
  "summary": "الملخص",
  "basic-info": "معلومات أساسية",
  "products-services": "المنتجات والخدمات",
  "market-info": "بيانات السوق",
  "financial-plan": "التخطيط المالي",
  "marketing-strategy": "استراتيجية التسويق"
};

// تعريف أيقونات التبويبات
const TABS_ICONS = {
  "summary": null,
  "basic-info": <Building className="h-4 w-4 ml-2" />,
  "products-services": <ShoppingBag className="h-4 w-4 ml-2" />,
  "market-info": <Users className="h-4 w-4 ml-2" />,
  "financial-plan": <LineChart className="h-4 w-4 ml-2" />,
  "marketing-strategy": <BarChart2 className="h-4 w-4 ml-2" />
};

export const BusinessInfoTabs: React.FC<BusinessInfoTabsProps> = ({
  activeTab,
  setActiveTab,
  businessInfo,
  updateBusinessInfo
}) => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isSmallMobile = useMediaQuery("(max-width: 480px)");
  
  // حالة للعرض المكثف للتبويبات
  const [compactTabs, setCompactTabs] = useState(false);
  
  // حساب نسبة إكمال كل قسم من البيانات
  const completionStatus = useMemo(() => {
    return {
      "summary": 100, // الملخص دائماً مكتمل
      "basic-info": calculateCompletionPercentage(businessInfo.basicInfo, [
        'businessName', 'description', 'legalStructure', 'foundingDate'
      ]),
      "products-services": calculateCompletionPercentage(businessInfo.productsServices, [
        'items', 'averageSellingPrice', 'averageProfitMargin'
      ]),
      "market-info": calculateCompletionPercentage(businessInfo.marketInfo, [
        'targetMarket', 'competitors', 'marketSize', 'marketShare'
      ]),
      "financial-plan": calculateCompletionPercentage(businessInfo.financialPlan, [
        'initialInvestment', 'monthlyOperatingCosts', 'breakEvenAnalysis'
      ]),
      "marketing-strategy": calculateCompletionPercentage(businessInfo.marketingStrategy, [
        'channels', 'marketingBudget', 'advertisingCostPercentage'
      ])
    };
  }, [businessInfo]);
  
  // وظيفة لحساب نسبة اكتمال قسم معين
  function calculateCompletionPercentage(sectionData: any, fields: string[]): number {
    if (!sectionData) return 0;
    
    let completedFields = 0;
    
    fields.forEach(field => {
      const value = sectionData[field];
      if (value !== undefined && value !== null) {
        // للمصفوفات، نتحقق من وجود عناصر
        if (Array.isArray(value)) {
          if (value.length > 0) completedFields++;
        }
        // للأرقام، نتحقق من أنها ليست صفر
        else if (typeof value === 'number') {
          if (value !== 0) completedFields++;
        }
        // للنصوص، نتحقق من أنها ليست فارغة
        else if (typeof value === 'string') {
          if (value.trim() !== '') completedFields++;
        }
        // للكائنات، نتحقق من وجودها فقط
        else if (typeof value === 'object') {
          completedFields++;
        }
        // للقيم الأخرى، نعتبرها مكتملة
        else {
          completedFields++;
        }
      }
    });
    
    return Math.round((completedFields / fields.length) * 100);
  }

  // تحديد لون البادج حسب نسبة الاكتمال
  function getCompletionBadgeColor(percentage: number) {
    if (percentage >= 80) return "bg-green-100 text-green-800 border-green-300";
    if (percentage >= 50) return "bg-amber-100 text-amber-800 border-amber-300";
    return "bg-gray-100 text-gray-800 border-gray-300";
  }

  // عرض قائمة التبويبات للشاشات الصغيرة جداً
  const renderMobileTabsMenu = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          {TABS_LABELS[activeTab as keyof typeof TABS_LABELS]}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {TABS_ORDER.map(tabId => (
          <DropdownMenuItem 
            key={tabId}
            onClick={() => setActiveTab(tabId)}
            className="flex items-center justify-between"
          >
            <span className="flex items-center">
              {TABS_ICONS[tabId as keyof typeof TABS_ICONS]}
              {TABS_LABELS[tabId as keyof typeof TABS_LABELS]}
            </span>
            {completionStatus[tabId as keyof typeof completionStatus] < 100 && (
              <Badge 
                variant="outline" 
                className={getCompletionBadgeColor(completionStatus[tabId as keyof typeof completionStatus])}
              >
                {completionStatus[tabId as keyof typeof completionStatus]}%
              </Badge>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div className="space-y-4">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        {isSmallMobile ? (
          <div className="flex justify-between items-center mb-4">
            {renderMobileTabsMenu()}
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setCompactTabs(!compactTabs)}
            >
              {compactTabs ? "عرض كامل" : "عرض مبسط"}
            </Button>
          </div>
        ) : (
          <TabsList className={`grid ${isMobile ? 'grid-cols-3 mb-2' : 'grid-cols-6'} gap-2`}>
            <TabsTrigger value="summary">
              الملخص
              {!isMobile && completionStatus["summary"] < 100 && (
                <Badge 
                  variant="outline" 
                  className={`mr-1 ${getCompletionBadgeColor(completionStatus["summary"])}`}
                >
                  {completionStatus["summary"]}%
                </Badge>
              )}
            </TabsTrigger>
            
            <TabsTrigger value="basic-info">
              <Building className="ml-2 h-4 w-4" />
              {!isMobile && "معلومات أساسية"}
              {!isMobile && completionStatus["basic-info"] < 100 && (
                <Badge 
                  variant="outline" 
                  className={`mr-1 ${getCompletionBadgeColor(completionStatus["basic-info"])}`}
                >
                  {completionStatus["basic-info"]}%
                </Badge>
              )}
            </TabsTrigger>
            
            <TabsTrigger value="products-services">
              <ShoppingBag className="ml-2 h-4 w-4" />
              {!isMobile && "المنتجات والخدمات"}
              {!isMobile && completionStatus["products-services"] < 100 && (
                <Badge 
                  variant="outline" 
                  className={`mr-1 ${getCompletionBadgeColor(completionStatus["products-services"])}`}
                >
                  {completionStatus["products-services"]}%
                </Badge>
              )}
            </TabsTrigger>
            
            <TabsTrigger value="market-info">
              <Users className="ml-2 h-4 w-4" />
              {!isMobile && "بيانات السوق"}
              {!isMobile && completionStatus["market-info"] < 100 && (
                <Badge 
                  variant="outline" 
                  className={`mr-1 ${getCompletionBadgeColor(completionStatus["market-info"])}`}
                >
                  {completionStatus["market-info"]}%
                </Badge>
              )}
            </TabsTrigger>
            
            <TabsTrigger value="financial-plan">
              <LineChart className="ml-2 h-4 w-4" />
              {!isMobile && "التخطيط المالي"}
              {!isMobile && completionStatus["financial-plan"] < 100 && (
                <Badge 
                  variant="outline" 
                  className={`mr-1 ${getCompletionBadgeColor(completionStatus["financial-plan"])}`}
                >
                  {completionStatus["financial-plan"]}%
                </Badge>
              )}
            </TabsTrigger>
            
            <TabsTrigger value="marketing-strategy">
              <BarChart2 className="ml-2 h-4 w-4" />
              {!isMobile && "استراتيجية التسويق"}
              {!isMobile && completionStatus["marketing-strategy"] < 100 && (
                <Badge 
                  variant="outline" 
                  className={`mr-1 ${getCompletionBadgeColor(completionStatus["marketing-strategy"])}`}
                >
                  {completionStatus["marketing-strategy"]}%
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>
        )}

        {/* عرض اسم التبويب الحالي في الأجهزة المحمولة */}
        {isMobile && !isSmallMobile && (
          <div className="text-center font-medium mb-2 flex items-center justify-center">
            {TABS_ICONS[activeTab as keyof typeof TABS_ICONS]}
            {TABS_LABELS[activeTab as keyof typeof TABS_LABELS]}
            {completionStatus[activeTab as keyof typeof completionStatus] < 100 && (
              <Badge 
                variant="outline" 
                className={`mr-2 ${getCompletionBadgeColor(completionStatus[activeTab as keyof typeof completionStatus])}`}
              >
                {completionStatus[activeTab as keyof typeof completionStatus]}%
              </Badge>
            )}
          </div>
        )}

        <TabsContent value="summary" className="space-y-4">
          <BusinessInfoSummary businessInfo={businessInfo} />
        </TabsContent>

        <TabsContent value="basic-info">
          <Card className="border-transparent">
            <CardContent className={compactTabs ? "p-2" : "p-4"}>
              <BasicInfoForm 
                data={businessInfo.basicInfo} 
                onUpdate={(data) => updateBusinessInfo('basicInfo', data)}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products-services">
          <Card className="border-transparent">
            <CardContent className={compactTabs ? "p-2" : "p-4"}>
              <ProductsServicesForm 
                data={businessInfo.productsServices} 
                onUpdate={(data) => updateBusinessInfo('productsServices', data)}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market-info">
          <Card className="border-transparent">
            <CardContent className={compactTabs ? "p-2" : "p-4"}>
              <MarketInfoForm 
                data={businessInfo.marketInfo} 
                onUpdate={(data) => updateBusinessInfo('marketInfo', data)}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial-plan">
          <Card className="border-transparent">
            <CardContent className={compactTabs ? "p-2" : "p-4"}>
              <FinancialPlanForm 
                data={businessInfo.financialPlan} 
                onUpdate={(data) => updateBusinessInfo('financialPlan', data)}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marketing-strategy">
          <Card className="border-transparent">
            <CardContent className={compactTabs ? "p-2" : "p-4"}>
              <MarketingStrategyForm 
                data={businessInfo.marketingStrategy} 
                onUpdate={(data) => updateBusinessInfo('marketingStrategy', data)}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* إضافة أزرار التنقل بين التبويبات ومؤشر التقدم */}
      <TabNavigation 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        tabsOrder={TABS_ORDER}
        tabsLabels={TABS_LABELS}
        tabsCompletionStatus={completionStatus}
        compactMode={compactTabs || isSmallMobile}
      />
    </div>
  );
};
