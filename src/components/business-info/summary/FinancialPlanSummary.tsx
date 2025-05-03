
import React from "react";
import { LineChart } from "lucide-react";
import { BusinessInformation } from "@/types/business-info";
import { formatCurrency } from "@/utils/calculationUtils";
import { Separator } from "@/components/ui/separator";

interface FinancialPlanSummaryProps {
  businessInfo: BusinessInformation;
}

export const FinancialPlanSummary: React.FC<FinancialPlanSummaryProps> = ({ businessInfo }) => {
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

  // Content for financial plan section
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
    );
  };
  
  return (
    <>
      <LineChart className="ml-2 h-5 w-5" />
      {renderContent()}
    </>
  );
};
