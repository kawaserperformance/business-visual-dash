
import React, { useMemo, Suspense, lazy } from "react";
import { BreakEvenHeader } from "@/components/dashboard/BreakEvenHeader";
import { Link } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { generateCostBreakdownData } from "@/utils/calculationUtils";
import { useBreakEvenCalculation } from "@/hooks/useBreakEvenCalculation";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { InfoIcon, Loader } from "lucide-react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { LazyChart } from "@/components/charts/LazyChart";

// تحميل المكونات بشكل كسول بطريقة صحيحة مع استخدام مكون LazyChart
const ChartLoader = ({ height = "300px" }: { height?: string }) => (
  <div 
    className="w-full flex items-center justify-center bg-muted/30 rounded-lg animate-pulse" 
    style={{ height }}
  >
    <div className="text-center">
      <Loader className="h-8 w-8 mx-auto mb-2 animate-spin text-muted-foreground" />
      <p className="text-sm text-muted-foreground">جاري تحميل البيانات...</p>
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
    refreshCalculations 
  } = useBreakEvenCalculation();
  
  const handleExportPDF = () => {
    toast.info("قريباً", {
      description: "سيتم إضافة ميزة تصدير التقرير كملف PDF في التحديثات القادمة."
    });
  };
  
  // تحسين الأداء باستخدام useMemo للبيانات المحسوبة مع فحص القيم الصفرية
  const costBreakdownData = useMemo(() => {
    if (!businessParams || businessParams.monthlyFixedCost <= 0) {
      return [];
    }
    return generateCostBreakdownData(businessParams, results);
  }, [businessParams, results]);

  // معالج تحديث البيانات مع تأخير لتجنب التحديثات المتكررة
  const handleRefresh = async () => {
    toast.info("جاري تحديث البيانات", { id: "refresh-data" });
    refreshCalculations();
  };
  
  return (
    <div dir="rtl" className="space-y-6 pb-10">
      <BreakEvenHeader 
        onExportPDF={handleExportPDF} 
        isUsingStoredData={isUsingStoredData}
        businessInfo={businessInfo}
      />
      
      <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4">
        <div className="flex gap-3 items-start">
          <InfoIcon className="text-blue-500 shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-blue-800 dark:text-blue-300">صفحة تقارير فقط</h3>
            <p className="text-blue-700 dark:text-blue-400 text-sm">
              هذه الصفحة تعرض تقارير وتحليلات نقطة التعادل فقط. لتعديل البيانات، يرجى الانتقال إلى{" "}
              <Link to="/business-info" className="font-semibold underline underline-offset-2">
                صفحة بيانات النشاط
              </Link>.
            </p>
          </div>
        </div>
      </div>
      
      <ErrorBoundary onReset={handleRefresh}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1 md:col-span-3">
            <LazyChart
              componentPath="dashboard/BreakEvenChart"
              props={{
                data: breakEvenChartData,
                breakEvenPoint: results.breakEvenUnits,
                results: results,
                isUsingStoredData: isUsingStoredData
              }}
              height="400px"
              fallback={<ChartLoader height="400px" />}
            />
          </div>
          
          <div className="col-span-1 md:col-span-3">
            <LazyChart
              componentPath="dashboard/TargetProfitAnalysis"
              props={{
                businessParams: businessParams,
                results: results,
                updateBusinessParams: null,
                readOnly: true,
                isUsingStoredData: isUsingStoredData
              }}
              height="300px"
              fallback={<ChartLoader height="300px" />}
            />
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <LazyChart
              componentPath="dashboard/RecommendationsCard"
              props={{
                businessParams: businessParams,
                results: results,
                businessInfo: businessInfo,
                isUsingStoredData: isUsingStoredData
              }}
              height="250px"
              fallback={<ChartLoader height="250px" />}
            />
          </div>
          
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
              fallback={<ChartLoader height="250px" />}
            />
          </div>
          
          <div className="col-span-1 md:col-span-3">
            <LazyChart
              componentPath="dashboard/CostBreakdownChart"
              props={{
                data: costBreakdownData,
                isUsingStoredData: isUsingStoredData
              }}
              height="300px"
              fallback={<ChartLoader height="300px" />}
            />
          </div>
          
          <div className="col-span-1 md:col-span-3">
            <LazyChart
              componentPath="dashboard/CostTrendsChart"
              props={{
                businessParams: businessParams,
                results: results,
                businessInfo: businessInfo,
                isUsingStoredData: isUsingStoredData
              }}
              height="300px"
              fallback={<ChartLoader height="300px" />}
            />
          </div>
        </div>
      </ErrorBoundary>
    </div>
  );
}
