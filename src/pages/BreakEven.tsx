
import React, { useMemo, Suspense } from "react";
import { BreakEvenHeader } from "@/components/dashboard/BreakEvenHeader";
import { Link } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { useBreakEvenCalculation } from "@/hooks/useBreakEvenCalculation";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { InfoIcon, Loader } from "lucide-react";
import { toast } from "sonner";
import { LazyChart } from "@/components/charts/LazyChart";
import { BusinessLoadingSkeleton } from "@/components/business-info/layout/BusinessLoadingSkeleton";

// مكون مُحسّن لعرض حالة التحميل للمخططات
const ChartSkeleton = ({ height = "300px", title = "" }: { height?: string; title?: string }) => (
  <div className="animate-pulse space-y-2 w-full">
    {title && (
      <div className="h-6 bg-muted/50 rounded-md w-1/3"></div>
    )}
    <div 
      className="w-full rounded-lg bg-muted/30 flex items-center justify-center" 
      style={{ height }}
    >
      <div className="text-center">
        <Loader className="h-8 w-8 mx-auto mb-2 animate-spin text-muted-foreground/60" />
        <p className="text-sm text-muted-foreground">جاري تحميل البيانات...</p>
      </div>
    </div>
  </div>
);

export default function BreakEven() {
  const { businessInfo } = useBusinessContext();
  const { 
    businessParams, 
    results, 
    breakEvenChartData, 
    isUsingStoredData,
    refreshCalculations,
    isLoading 
  } = useBreakEvenCalculation();
  
  // وظيفة مُحسَّنة لتصدير البيانات
  const handleExportPDF = () => {
    toast.info("قريباً", {
      description: "سيتم إضافة ميزة تصدير التقرير كملف PDF في التحديثات القادمة."
    });
  };
  
  // معالج تحديث البيانات
  const handleRefresh = () => {
    toast.info("جاري تحديث البيانات", { id: "refresh-data" });
    refreshCalculations();
  };
  
  // إظهار حالة التحميل الكاملة للصفحة عند تحميل البيانات لأول مرة
  if (isLoading) {
    return <BusinessLoadingSkeleton type="summary" />;
  }
  
  return (
    <div dir="rtl" className="space-y-6 pb-10">
      <BreakEvenHeader 
        onExportPDF={handleExportPDF} 
        isUsingStoredData={isUsingStoredData}
        businessInfo={businessInfo}
      />
      
      <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
        <div className="flex gap-3 items-start">
          <InfoIcon className="text-blue-500 shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-blue-800 dark:text-blue-300">صفحة تقارير فقط</h3>
            <p className="text-blue-700 dark:text-blue-400 text-sm">
              هذه الصفحة تعرض تقارير وتحليلات نقطة التعادل فقط. لتعديل البيانات، يرجى الانتقال إلى{" "}
              <Link to="/business-info" className="font-semibold underline underline-offset-2 text-primary hover:text-primary/80">
                صفحة بيانات النشاط
              </Link>.
            </p>
          </div>
        </div>
      </div>
      
      <ErrorBoundary onReset={handleRefresh}>
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          {/* مخطط نقطة التعادل الرئيسي - يحتل عرض الشاشة كاملاً */}
          <div>
            <LazyChart
              componentPath="dashboard/BreakEvenChart"
              props={{
                data: breakEvenChartData,
                breakEvenPoint: results.breakEvenUnits,
                results: results,
                isUsingStoredData: isUsingStoredData
              }}
              height="400px"
              fallback={<ChartSkeleton height="400px" title="تحليل نقطة التعادل" />}
              className="glass-card"
            />
          </div>
          
          {/* تحليل الربح المستهدف - يحتل عرض الشاشة كاملاً */}
          <div>
            <LazyChart
              componentPath="dashboard/target-profit/TargetProfitAnalysis"
              props={{
                businessParams: businessParams,
                results: results,
                updateBusinessParams: null,
                readOnly: true,
                isUsingStoredData: isUsingStoredData
              }}
              height="auto"
              fallback={<ChartSkeleton height="300px" title="تحليل الربح المستهدف" />}
              className="glass-card"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {/* التوصيات - يأخذ 2/3 من العرض في الشاشات المتوسطة والكبيرة */}
            <div className="md:col-span-2">
              <LazyChart
                componentPath="dashboard/RecommendationsCard"
                props={{
                  businessParams: businessParams,
                  results: results,
                  businessInfo: businessInfo,
                  isUsingStoredData: isUsingStoredData
                }}
                height="250px"
                fallback={<ChartSkeleton height="250px" title="التوصيات" />}
                className="glass-card"
              />
            </div>
            
            {/* مخطط الربحية - يأخذ 1/3 من العرض في الشاشات المتوسطة والكبيرة */}
            <div>
              <LazyChart
                componentPath="dashboard/ProfitabilityChart"
                props={{
                  revenue: results.totalMonthlySales,
                  costs: results.totalMonthlyCost,
                  profit: results.monthlyProfit,
                  isUsingStoredData: isUsingStoredData
                }}
                height="250px"
                fallback={<ChartSkeleton height="250px" title="الربحية" />}
                className="glass-card"
              />
            </div>
          </div>
          
          {/* مخطط توزيع التكاليف - يحتل عرض الشاشة كاملاً */}
          <div>
            <LazyChart
              componentPath="dashboard/CostBreakdownChart"
              props={{
                data: useMemo(() => {
                  if (!businessParams || businessParams.monthlyFixedCost <= 0) {
                    return [];
                  }
                  return [
                    { name: "تكاليف ثابتة", value: businessParams.monthlyFixedCost, color: "#3b82f6" },
                    { name: "تكاليف متغيرة", value: results.monthlyVariableCost, color: "#10b981" },
                    { name: "تكاليف التسويق", value: results.totalMarketingCost, color: "#8b5cf6" }
                  ];
                }, [businessParams, results]),
                isUsingStoredData: isUsingStoredData
              }}
              height="300px"
              fallback={<ChartSkeleton height="300px" title="تحليل التكاليف" />}
              className="glass-card"
            />
          </div>
          
          {/* مخططات اتجاهات التكاليف - يحتل عرض الشاشة كاملاً */}
          <div>
            <LazyChart
              componentPath="dashboard/CostTrendsChart"
              props={{
                businessParams: businessParams,
                results: results,
                businessInfo: businessInfo,
                isUsingStoredData: isUsingStoredData
              }}
              height="300px"
              fallback={<ChartSkeleton height="300px" title="اتجاهات التكاليف" />}
              className="glass-card"
            />
          </div>
        </div>
      </ErrorBoundary>
    </div>
  );
}
