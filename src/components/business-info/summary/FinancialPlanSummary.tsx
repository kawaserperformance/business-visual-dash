
import React, { useMemo } from "react";
import { LineChart } from "lucide-react";
import { BusinessInformation } from "@/types/business-info";
import { formatCurrency } from "@/utils/calculationUtils";
import { Separator } from "@/components/ui/separator";
import { useBusinessContext } from "@/contexts/BusinessContext";

interface FinancialPlanSummaryProps {
  businessInfo: BusinessInformation;
}

export const FinancialPlanSummary: React.FC<FinancialPlanSummaryProps> = ({ businessInfo }) => {
  const { calculationResults } = useBusinessContext();
  
  // استخدام النتائج المحسوبة من BusinessContext بدلاً من إعادة الحساب
  const financialMetrics = useMemo(() => {
    return {
      // استخدام القيم المحسوبة من calculationResults إن وجدت
      totalMonthlyCost: calculationResults?.totalMonthlyCost || calculateTotalMonthlyCost(),
      estimatedMonthlyRevenue: calculationResults?.totalMonthlySales || calculateEstimatedMonthlyRevenue(),
      monthlyProfit: calculationResults?.monthlyProfit || 
                     (calculateEstimatedMonthlyRevenue() - calculateTotalMonthlyCost()),
      breakEvenTimeframe: businessInfo.financialPlan.breakEvenTimeframe || 
                         (calculationResults?.paybackPeriodMonths ? Math.ceil(calculationResults.paybackPeriodMonths) : 0)
    };
  }, [businessInfo, calculationResults]);

  // احتساب إجمالي التكاليف الشهرية
  function calculateTotalMonthlyCost() {
    const { financialPlan, marketingStrategy } = businessInfo;
    return financialPlan.monthlyFixedCost + 
           marketingStrategy.contentProductionCost + 
           marketingStrategy.influencerMarketingCost + 
           marketingStrategy.marketingTeamCost;
  };

  // احتساب الإيرادات الشهرية المتوقعة
  function calculateEstimatedMonthlyRevenue() {
    const { financialPlan, productsServices } = businessInfo;
    return financialPlan.expectedMonthlyUnits * productsServices.averageSellingPrice;
  };

  // محتوى قسم الخطة المالية
  const renderContent = () => {
    if (businessInfo.financialPlan.monthlyFixedCost === 0) {
      return (
        <div className="text-center py-4 text-muted-foreground">
          لم يتم إدخال بيانات التخطيط المالي بعد. يرجى الانتقال إلى قسم "التخطيط المالي" لإضافة البيانات.
        </div>
      );
    }
    
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-muted/50 rounded-lg text-center">
            <p className="text-sm text-muted-foreground">التكلفة الشهرية</p>
            <p className="text-xl font-bold">{formatCurrency(financialMetrics.totalMonthlyCost)}</p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg text-center">
            <p className="text-sm text-muted-foreground">الإيرادات الشهرية المتوقعة</p>
            <p className="text-xl font-bold">{formatCurrency(financialMetrics.estimatedMonthlyRevenue)}</p>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg text-center">
            <p className="text-sm text-muted-foreground">الربح الشهري المتوقع</p>
            <p className={`text-xl font-bold ${financialMetrics.monthlyProfit < 0 ? "text-destructive" : ""}`}>
              {formatCurrency(financialMetrics.monthlyProfit)}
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
            <p className="font-semibold">
              {financialMetrics.breakEvenTimeframe} شهر
            </p>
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
        
        {calculationResults && (
          <>
            <Separator className="my-2" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">نقطة التعادل (الوحدات)</p>
                <p className="font-semibold">{Math.round(calculationResults.breakEvenUnits)} وحدة</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">نقطة التعادل (الإيرادات)</p>
                <p className="font-semibold">{formatCurrency(calculationResults.breakEvenRevenue)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">العائد على الاستثمار</p>
                <p className="font-semibold">{calculationResults.roi.toFixed(1)}%</p>
              </div>
            </div>
          </>
        )}
      </div>
    );
  };
  
  return (
    <>
      <LineChart className="ml-2 h-5 w-5" />
      {renderContent()}
    </>
  );
};
