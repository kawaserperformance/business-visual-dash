
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessInformation } from "@/types/business-info";
import { Building, ShoppingBag, Users, LineChart, BarChart2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/utils/calculationUtils";

interface BusinessInfoSummaryProps {
  businessInfo: BusinessInformation;
}

export const BusinessInfoSummary: React.FC<BusinessInfoSummaryProps> = ({ businessInfo }) => {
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
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center">
              <ShoppingBag className="ml-2 h-5 w-5" />
              المنتجات والخدمات
            </CardTitle>
          </CardHeader>
          <CardContent>
            {businessInfo.productsServices.items.length === 0 ? (
              <p className="text-muted-foreground text-sm">لا توجد منتجات أو خدمات مضافة</p>
            ) : (
              <div className="space-y-2">
                <p className="text-sm">عدد المنتجات: <span className="font-semibold">{businessInfo.productsServices.items.length}</span></p>
                <p className="text-sm">متوسط سعر البيع: <span className="font-semibold">{formatCurrency(businessInfo.productsServices.averageSellingPrice)}</span></p>
                <p className="text-sm">متوسط هامش الربح: <span className="font-semibold">{businessInfo.productsServices.averageProfitMargin.toFixed(2)}%</span></p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center">
              <Users className="ml-2 h-5 w-5" />
              بيانات السوق
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!businessInfo.marketInfo.targetMarket ? (
              <p className="text-muted-foreground text-sm">لم يتم إدخال معلومات السوق</p>
            ) : (
              <div className="space-y-2">
                <p className="text-sm">حجم السوق: <span className="font-semibold">{formatCurrency(businessInfo.marketInfo.marketSize)}</span></p>
                <p className="text-sm">الحصة السوقية: <span className="font-semibold">{businessInfo.marketInfo.marketShare}%</span></p>
                <p className="text-sm">معدل النمو: <span className="font-semibold">{businessInfo.marketInfo.marketGrowthRate}%</span></p>
                <p className="text-sm">المنافسين: <span className="font-semibold">{businessInfo.marketInfo.competitors.length}</span></p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center">
              <BarChart2 className="ml-2 h-5 w-5" />
              استراتيجية التسويق
            </CardTitle>
          </CardHeader>
          <CardContent>
            {businessInfo.marketingStrategy.channels.length === 0 ? (
              <p className="text-muted-foreground text-sm">لم يتم تحديد قنوات تسويقية</p>
            ) : (
              <div className="space-y-2">
                <p className="text-sm">ميزانية التسويق: <span className="font-semibold">{formatCurrency(businessInfo.marketingStrategy.marketingBudget)}</span></p>
                <p className="text-sm">عدد القنوات: <span className="font-semibold">{businessInfo.marketingStrategy.channels.length}</span></p>
                <p className="text-sm">نسبة الإعلانات: <span className="font-semibold">{businessInfo.marketingStrategy.advertisingCostPercentage}%</span></p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <LineChart className="ml-2 h-5 w-5" />
            ملخص التخطيط المالي
          </CardTitle>
        </CardHeader>
        <CardContent>
          {businessInfo.financialPlan.monthlyFixedCost === 0 ? (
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
          )}
        </CardContent>
      </Card>
    </div>
  );
};
