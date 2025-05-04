
import React, { useMemo } from "react";
import { BreakEvenChart } from "@/components/dashboard/BreakEvenChart";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { ProfitabilityChart } from "@/components/dashboard/ProfitabilityChart";
import { CostTrendsChart } from "@/components/dashboard/CostTrendsChart";
import { TargetProfitAnalysis } from "@/components/dashboard/TargetProfitAnalysis";
import { InfoIcon } from "lucide-react";
import { toast } from "sonner";
import { BreakEvenHeader } from "@/components/dashboard/BreakEvenHeader";
import { Link } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { generateCostBreakdownData } from "@/utils/calculationUtils";
import { useBreakEvenCalculation } from "@/hooks/useBreakEvenCalculation";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";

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
  
  // تحسين الأداء باستخدام useMemo للبيانات المحسوبة
  const costBreakdownData = useMemo(() => {
    if (businessParams.monthlyFixedCost <= 0) {
      return [];
    }
    return generateCostBreakdownData(businessParams, results);
  }, [businessParams, results]);

  // معالج تحديث البيانات
  const handleRefresh = async () => {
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
            <BreakEvenChart 
              data={breakEvenChartData} 
              breakEvenPoint={results.breakEvenUnits}
              results={results}
              isUsingStoredData={isUsingStoredData}
            />
          </div>
          
          <div className="col-span-1 md:col-span-3">
            <TargetProfitAnalysis
              businessParams={businessParams}
              results={results}
              updateBusinessParams={null}
              readOnly={true}
              isUsingStoredData={isUsingStoredData} 
            />
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <RecommendationsCard 
              businessParams={businessParams}
              results={results}
              businessInfo={businessInfo}
              isUsingStoredData={isUsingStoredData}
            />
          </div>
          
          <div>
            <ProfitabilityChart 
              revenue={results.totalMonthlySales} 
              costs={results.totalMonthlyCost}
              profit={results.monthlyProfit}
              isUsingStoredData={isUsingStoredData}
            />
          </div>
          
          <div className="col-span-1 md:col-span-3">
            <CostBreakdownChart 
              data={costBreakdownData}
              isUsingStoredData={isUsingStoredData}
            />
          </div>
          
          <div className="col-span-1 md:col-span-3">
            <CostTrendsChart 
              businessParams={businessParams}
              results={results}
              businessInfo={businessInfo}
              isUsingStoredData={isUsingStoredData}
            />
          </div>
        </div>
      </ErrorBoundary>
    </div>
  );
}
