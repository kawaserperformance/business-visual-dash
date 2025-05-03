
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

interface CostsReportViewProps {
  businessParams: BusinessParams;
  costBreakdownData: any[];
  marketingCostData: any[];
  sensitivityScenarios: any[];
  results: CalculationResults;
}

export function CostsReportView({
  businessParams,
  costBreakdownData,
  marketingCostData,
  sensitivityScenarios,
  results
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
