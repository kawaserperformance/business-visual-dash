
import React from "react";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { SensitivityAnalysisTable } from "@/components/dashboard/SensitivityAnalysisTable";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { CostTrendsChart } from "@/components/dashboard/CostTrendsChart";
import { CostEfficiencyMetrics } from "@/components/dashboard/CostEfficiencyMetrics";
import { CostOptimizationCard } from "@/components/dashboard/CostOptimizationCard";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { useMediaQuery } from "@/hooks/use-media-query";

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
    <div className="space-y-4 md:space-y-6">
      {/* Responsive grid layout with improved spacing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
        <div className={`${getChartHeight()} shadow-sm rounded-lg overflow-hidden`}>
          <CostBreakdownChart data={costBreakdownData} />
        </div>
        
        <div className={`${getChartHeight()} shadow-sm rounded-lg overflow-hidden`}>
          <MarketingCostsChart data={marketingCostData} />
        </div>
      </div>
      
      <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-3 md:p-4">
        <CostEfficiencyMetrics 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div className={`${getChartHeight()} shadow-sm rounded-lg overflow-hidden`}>
        <CostTrendsChart 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-3 md:p-4">
        <CostOptimizationCard 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div className="overflow-x-auto bg-white/60 dark:bg-gray-800/60 rounded-lg shadow-sm p-2 md:p-4">
        <SensitivityAnalysisTable 
          scenarios={sensitivityScenarios} 
        />
      </div>
    </div>
  );
}
