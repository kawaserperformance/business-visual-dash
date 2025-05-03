
import React from "react";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { SensitivityAnalysisTable } from "@/components/dashboard/SensitivityAnalysisTable";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { CostTrendsChart } from "@/components/dashboard/CostTrendsChart";
import { CostEfficiencyMetrics } from "@/components/dashboard/CostEfficiencyMetrics";
import { CostOptimizationCard } from "@/components/dashboard/CostOptimizationCard";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
  // Use media queries to adjust layout based on screen size
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640;
  const isMediumScreen = typeof window !== 'undefined' && window.innerWidth >= 640 && window.innerWidth < 1024;

  // Determine chart heights based on screen size
  const getChartHeight = () => {
    if (isSmallScreen) return "h-[280px]";
    if (isMediumScreen) return "h-[320px]";
    return "h-[380px]";
  };

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0">
          <CardTitle className="text-xl">نظرة عامة على التكاليف</CardTitle>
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
        <CardHeader className="px-0">
          <CardTitle className="text-xl">مؤشرات الكفاءة</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-4 md:p-6">
            <CostEfficiencyMetrics 
              businessParams={businessParams}
              results={results}
            />
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0">
          <CardTitle className="text-xl">تحليل الحساسية</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="overflow-x-auto bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-4">
            <SensitivityAnalysisTable 
              scenarios={sensitivityScenarios} 
            />
          </div>
        </CardContent>
      </Card>
      
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="px-0">
          <CardTitle className="text-xl">اتجاهات التكاليف</CardTitle>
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
        <CardHeader className="px-0">
          <CardTitle className="text-xl">توصيات تحسين التكاليف</CardTitle>
        </CardHeader>
        <CardContent className="px-0">
          <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-4 md:p-6">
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
