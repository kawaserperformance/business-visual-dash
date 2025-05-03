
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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <CostBreakdownChart data={costBreakdownData} />
      </div>
      
      <div>
        <MarketingCostsChart data={marketingCostData} />
      </div>
      
      <div className="col-span-1 md:col-span-2">
        <CostEfficiencyMetrics 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div className="col-span-1 md:col-span-2">
        <CostTrendsChart 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div className="col-span-1 md:col-span-2">
        <CostOptimizationCard 
          businessParams={businessParams}
          results={results}
        />
      </div>
      
      <div className="col-span-1 md:col-span-2">
        <SensitivityAnalysisTable 
          scenarios={sensitivityScenarios} 
        />
      </div>
    </div>
  );
}
