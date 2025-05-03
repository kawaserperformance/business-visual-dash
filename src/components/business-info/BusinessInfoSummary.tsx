
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessInformation } from "@/types/business-info";
import { Building, ShoppingBag, Users, LineChart, BarChart2, Layers, ArrowRightCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";

interface BusinessInfoSummaryProps {
  businessInfo: BusinessInformation;
}

export const BusinessInfoSummary: React.FC<BusinessInfoSummaryProps> = ({ businessInfo }) => {
  const { getDataRelationships } = useBusinessContext();
  const relationships = getDataRelationships();

  // Calculate total monthly cost
  const calculateTotalMonthlyCost = () => {
    const { financialPlan, marketingStrategy } = businessInfo;
    return financialPlan.monthlyFixedCost + 
           marketingStrategy.contentProductionCost + 
           marketingStrategy.influencerMarketingCost + 
           marketingStrategy.marketingTeamCost;
  };

  // Calculate estimated monthly revenue
  const calculateEstimatedMonthlyRevenue = () => {
    const { financialPlan, productsServices } = businessInfo;
    return financialPlan.expectedMonthlyUnits * productsServices.averageSellingPrice;
  };

  const totalMonthlyCost = calculateTotalMonthlyCost();
  const estimatedMonthlyRevenue = calculateEstimatedMonthlyRevenue();
  const estimatedMonthlyProfit = estimatedMonthlyRevenue - totalMonthlyCost;

  // Render a section with its relationships
  const renderSectionWithRelationships = (
    section: keyof BusinessInformation,
    title: string, 
    icon: React.ReactNode, 
    content: React.ReactNode
  ) => {
    const relatedSections = relationships[section] || [];
    
    // Map section keys to readable names
    const sectionNames: Record<string, string> = {
      'basicInfo': 'المعلومات الأساسية',
      'productsServices': 'المنتجات والخدمات',
      'marketInfo': 'معلومات السوق',
      'financialPlan': 'الخطة المالية',
      'marketingStrategy': 'استراتيجية التسويق'
    };
    
    return (
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center">
            {icon}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {content}
          
          {relatedSections.length > 0 && (
            <>
              <Separator className="my-2" />
              <div className="mt-3">
                <p className="text-xs text-muted-foreground mb-2 flex items-center">
                  <Layers className="inline mr-1 h-3 w-3" />
                  العلاقات والتأثيرات:
                </p>
                <div className="flex flex-wrap gap-1">
                  {relatedSections.map(relatedSection => (
                    <div 
                      key={`${section}-${relatedSection}`}
                      className="text-xs bg-muted rounded px-2 py-1 flex items-center"
                    >
                      <ArrowRightCircle className="h-3 w-3 ml-1" />
                      {sectionNames[relatedSection]}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Building className="ml-2 h-5 w-5" />
            نظرة عامة على النشاط التجاري
          </CardTitle>
        </CardHeader>
        <CardContent>
          {!businessInfo.basicInfo.businessName ? (
            <div className="text-center py-4 text-muted-foreground">
              لم يتم إدخال المعلومات الأساسية بعد. يرجى الانتقال إلى قسم "معلومات أساسية" لإضافة بيانات النشاط التجاري.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-lg">{businessInfo.basicInfo.businessName}</h3>
                  <p className="text-muted-foreground">{businessInfo.basicInfo.industry}</p>
                  <p className="mt-2">{businessInfo.basicInfo.description}</p>
                </div>
                <div className="space-y-2">
                  <p>
                    <span className="font-semibold">تاريخ التأسيس:</span> {businessInfo.basicInfo.foundedDate}
                  </p>
                  <p>
                    <span className="font-semibold">عدد الموظفين:</span> {businessInfo.basicInfo.employeesCount}
                  </p>
                  <p>
                    <span className="font-semibold">الموقع:</span> {businessInfo.basicInfo.location}
                  </p>
                  <p>
                    <span className="font-semibold">الاتصال:</span> {businessInfo.basicInfo.contactInfo.email} | {businessInfo.basicInfo.contactInfo.phone}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {renderSectionWithRelationships(
          'productsServices',
          'المنتجات والخدمات',
          <ShoppingBag className="ml-2 h-5 w-5" />,
          // Add null check for items array
          Array.isArray(businessInfo.productsServices.items) && businessInfo.productsServices.items.length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm">عدد المنتجات: <span className="font-semibold">{businessInfo.productsServices.items.length}</span></p>
              <p className="text-sm">متوسط سعر البيع: <span className="font-semibold">{formatCurrency(businessInfo.productsServices.averageSellingPrice)}</span></p>
              <p className="text-sm">متوسط هامش الربح: <span className="font-semibold">{businessInfo.productsServices.averageProfitMargin.toFixed(2)}%</span></p>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">لا توجد منتجات أو خدمات مضافة</p>
          )
        )}
        
        {renderSectionWithRelationships(
          'marketInfo',
          'بيانات السوق',
          <Users className="ml-2 h-5 w-5" />,
          !businessInfo.marketInfo.targetMarket ? (
            <p className="text-muted-foreground text-sm">لم يتم إدخال معلومات السوق</p>
          ) : (
            <div className="space-y-2">
              <p className="text-sm">حجم السوق: <span className="font-semibold">{formatCurrency(businessInfo.marketInfo.marketSize)}</span></p>
              <p className="text-sm">الحصة السوقية: <span className="font-semibold">{businessInfo.marketInfo.marketShare}%</span></p>
              <p className="text-sm">معدل النمو: <span className="font-semibold">{businessInfo.marketInfo.marketGrowthRate}%</span></p>
              <p className="text-sm">المنافسين: <span className="font-semibold">{
                // Add null check for competitors array
                Array.isArray(businessInfo.marketInfo.competitors) 
                  ? businessInfo.marketInfo.competitors.length 
                  : 0
              }</span></p>
            </div>
          )
        )}
        
        {renderSectionWithRelationships(
          'marketingStrategy',
          'استراتيجية التسويق',
          <BarChart2 className="ml-2 h-5 w-5" />,
          // Add null check for channels array
          Array.isArray(businessInfo.marketingStrategy.channels) && businessInfo.marketingStrategy.channels.length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm">ميزانية التسويق: <span className="font-semibold">{formatCurrency(businessInfo.marketingStrategy.marketingBudget)}</span></p>
              <p className="text-sm">عدد القنوات: <span className="font-semibold">{businessInfo.marketingStrategy.channels.length}</span></p>
              <p className="text-sm">نسبة الإعلانات: <span className="font-semibold">{businessInfo.marketingStrategy.advertisingCostPercentage}%</span></p>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">لم يتم تحديد قنوات تسويقية</p>
          )
        )}
      </div>

      {renderSectionWithRelationships(
        'financialPlan',
        'ملخص التخطيط المالي',
        <LineChart className="ml-2 h-5 w-5" />,
        businessInfo.financialPlan.monthlyFixedCost === 0 ? (
          <div className="text-center py-4 text-muted-foreground">
            لم يتم إدخال بيانات التخطيط المالي بعد. يرجى الانتقال إلى قسم "التخطيط المالي" لإضافة البيانات.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">التكلفة الشهرية</p>
                <p className="text-xl font-bold">{formatCurrency(totalMonthlyCost)}</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">الإيرادات الشهرية المتوقعة</p>
                <p className="text-xl font-bold">{formatCurrency(estimatedMonthlyRevenue)}</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">الربح الشهري المتوقع</p>
                <p className={`text-xl font-bold ${estimatedMonthlyProfit < 0 ? "text-destructive" : ""}`}>
                  {formatCurrency(estimatedMonthlyProfit)}
                </p>
              </div>
            </div>
            
            <Separator className="my-2" />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">الاستثمار المبدئي</p>
                <p className="font-semibold">{formatCurrency(businessInfo.financialPlan.initialInvestment)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">فترة نقطة التعادل</p>
                <p className="font-semibold">{businessInfo.financialPlan.breakEvenTimeframe} شهر</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">الوحدات المتوقعة شهرياً</p>
                <p className="font-semibold">{businessInfo.financialPlan.expectedMonthlyUnits}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">نمو الإيرادات السنوي</p>
                <p className="font-semibold">{businessInfo.financialPlan.expectedRevenueGrowth}%</p>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};
