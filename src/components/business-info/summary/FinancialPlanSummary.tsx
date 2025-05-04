
import React, { useMemo } from "react";
import { LineChart } from "lucide-react";
import { BusinessInformation } from "@/types/business-info";
import { formatCurrency } from "@/utils/formatting/formatters";
import { Separator } from "@/components/ui/separator";
import { useBusinessContext } from "@/contexts/BusinessContext";

interface FinancialPlanSummaryProps {
  businessInfo: BusinessInformation;
}

export const FinancialPlanSummary: React.FC<FinancialPlanSummaryProps> = ({ businessInfo }) => {
  const { calculationResults } = useBusinessContext();
  
  // تحسين التحقق من وجود البيانات المالية
  const hasFinancialData = businessInfo?.financialPlan && 
    (typeof businessInfo.financialPlan.monthlyFixedCost === 'number' && businessInfo.financialPlan.monthlyFixedCost > 0 || 
     typeof businessInfo.financialPlan.monthlyUnits === 'number' && businessInfo.financialPlan.monthlyUnits > 0);
  
  // استخدام نتائج الحسابات الموحدة
  const financialMetrics = useMemo(() => {
    if (!businessInfo?.financialPlan) {
      return {
        totalMonthlyCost: 0,
        estimatedMonthlyRevenue: 0,
        monthlyProfit: 0,
        breakEvenTimeframe: 0
      };
    }
    
    try {
      return {
        // استخدام القيم المحسوبة من calculationResults
        totalMonthlyCost: calculationResults?.totalMonthlyCost || 0,
        estimatedMonthlyRevenue: calculationResults?.totalMonthlySales || 0,
        monthlyProfit: calculationResults?.monthlyProfit || 0,
        breakEvenTimeframe: calculationResults?.breakEvenMonths ? 
                            Math.ceil(calculationResults.breakEvenMonths) : 0
      };
    } catch (error) {
      console.error("Error calculating financial metrics:", error);
      return {
        totalMonthlyCost: 0,
        estimatedMonthlyRevenue: 0,
        monthlyProfit: 0,
        breakEvenTimeframe: 0
      };
    }
  }, [businessInfo, calculationResults]);

  // محتوى قسم الخطة المالية
  const renderContent = () => {
    if (!businessInfo?.financialPlan || !hasFinancialData) {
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
            <p className="font-semibold">{formatCurrency(businessInfo.financialPlan.initialInvestment || 0)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">فترة نقطة التعادل</p>
            <p className="font-semibold">
              {financialMetrics.breakEvenTimeframe || 0} شهر
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">الوحدات المتوقعة شهرياً</p>
            <p className="font-semibold">{businessInfo.financialPlan.monthlyUnits || 0}</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">سعر الوحدة</p>
            <p className="font-semibold">{formatCurrency(businessInfo.financialPlan.unitPrice || 0)}</p>
          </div>
        </div>
        
        {calculationResults && (
          <>
            <Separator className="my-2" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">نقطة التعادل (الوحدات)</p>
                <p className="font-semibold">{Math.round(calculationResults.breakEvenUnits || 0)} وحدة</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">نقطة التعادل (الإيرادات)</p>
                <p className="font-semibold">{formatCurrency(calculationResults.breakEvenRevenue || 0)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">العائد على الاستثمار</p>
                <p className="font-semibold">{(calculationResults.roi || 0).toFixed(1)}%</p>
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
