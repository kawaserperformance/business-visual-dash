
import React from "react";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { SensitivityAnalysisTable } from "@/components/dashboard/SensitivityAnalysisTable";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { CostTrendsChart } from "@/components/dashboard/CostTrendsChart";
import { CostEfficiencyMetrics } from "@/components/dashboard/CostEfficiencyMetrics";
import { CostOptimizationCard } from "@/components/dashboard/CostOptimizationCard";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";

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
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <div className="h-full">
          <CostBreakdownChart data={costBreakdownData} />
        </div>
        
        <div className="h-full">
          <MarketingCostsChart data={marketingCostData} />
        </div>
      </div>
      
      <div>
        <CostEfficiencyMetrics 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div>
        <CostTrendsChart 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div>
        <CostOptimizationCard 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div>
        <SensitivityAnalysisTable 
          scenarios={sensitivityScenarios} 
        />
      </div>
    </div>
  );
}
