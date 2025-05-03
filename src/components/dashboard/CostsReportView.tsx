
import React from "react";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { SensitivityAnalysisTable } from "@/components/dashboard/SensitivityAnalysisTable";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { CostTrendsChart } from "@/components/dashboard/CostTrendsChart";
import { CostEfficiencyMetrics } from "@/components/dashboard/CostEfficiencyMetrics";
import { CostOptimizationCard } from "@/components/dashboard/CostOptimizationCard";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useResponsive } from "@/hooks/use-responsive";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRightIcon, EditIcon, FileEditIcon } from "lucide-react";

interface CostsReportViewProps {
  businessParams: BusinessParams;
  costBreakdownData: any[];
  marketingCostData: any[];
  sensitivityScenarios: any[];
  results: CalculationResults;
  isUsingStoredData: boolean;
}

export function CostsReportView({
  businessParams,
  costBreakdownData,
  marketingCostData,
  sensitivityScenarios,
  results,
  isUsingStoredData
}: CostsReportViewProps) {
  const { isMobile, isTablet, isDesktop } = useResponsive();

  // تحديد ارتفاع الرسوم البيانية بناءً على حجم الشاشة
  const getChartHeight = (): string => {
    if (isMobile) return "h-[250px]";
    if (isTablet) return "h-[320px]";
    return "h-[380px]";
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {isUsingStoredData ? (
        <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-4 flex items-start gap-3">
          <div className="text-green-600 shrink-0 mt-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-green-800 dark:text-green-400 text-sm">البيانات متزامنة</h3>
            <p className="text-green-700 dark:text-green-300 text-sm">
              يتم عرض تقارير التكاليف بناءً على بيانات النشاط التجاري المخزنة.
            </p>
          </div>
        </div>
      ) : (
        <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-4 flex items-start gap-3">
          <div className="text-yellow-600 shrink-0 mt-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-yellow-800 dark:text-yellow-400 text-sm">بيانات غير مكتملة</h3>
            <p className="text-yellow-700 dark:text-yellow-300 text-sm mb-2">
              لإظهار تقارير أكثر دقة، يرجى استكمال بيانات النشاط التجاري.
            </p>
            <Link to="/business-info">
              <Button variant="outline" size="sm" className="text-xs h-7 bg-white dark:bg-transparent">
                <FileEditIcon className="h-3 w-3 mr-1" /> استكمال بيانات النشاط
                <ArrowRightIcon className="h-3 w-3 mr-1" />
              </Button>
            </Link>
          </div>
        </div>
      )}

      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 py-2 md:py-4">
          <CardTitle className="text-lg md:text-xl">نظرة عامة على التكاليف</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className={`${getChartHeight()} shadow-sm rounded-lg overflow-hidden bg-white dark:bg-gray-800/60`}>
              <CostBreakdownChart data={costBreakdownData} />
            </div>
            
            <div className={`${getChartHeight()} shadow-sm rounded-lg overflow-hidden bg-white dark:bg-gray-800/60`}>
              <MarketingCostsChart data={marketingCostData} />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 py-2 md:py-4">
          <CardTitle className="text-lg md:text-xl">مؤشرات الكفاءة</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-3 md:p-5">
            <CostEfficiencyMetrics 
              businessParams={businessParams}
              results={results}
            />
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 py-2 md:py-4">
          <CardTitle className="text-lg md:text-xl">تحليل الحساسية</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-3 md:p-4">
            <SensitivityAnalysisTable 
              scenarios={sensitivityScenarios} 
            />
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 py-2 md:py-4">
          <CardTitle className="text-lg md:text-xl">اتجاهات التكاليف</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className={`${getChartHeight()} shadow-sm rounded-lg overflow-hidden bg-white dark:bg-gray-800/60`}>
            <CostTrendsChart 
              businessParams={businessParams}
              results={results}
            />
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0 py-2 md:py-4">
          <CardTitle className="text-lg md:text-xl">توصيات تحسين التكاليف</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-3 md:p-5">
            <CostOptimizationCard 
              businessParams={businessParams}
              results={results}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
