
import React, { useMemo } from "react";
import { formatCurrency } from "@/utils/calculationUtils";

interface TargetProfitSummaryProps {
  targetProfit: number;
  targetProfitUnits: number;
  targetProfitRevenue: number;
}

export function TargetProfitSummary({ 
  targetProfit, 
  targetProfitUnits, 
  targetProfitRevenue 
}: TargetProfitSummaryProps) {
  // Prepare the analysis data items
  const targetAnalysisData = useMemo(() => [
    {
      label: "الربح الشهري المستهدف:",
      value: formatCurrency(targetProfit)
    },
    {
      label: "عدد الوحدات المطلوبة:",
      value: `${Math.ceil(targetProfitUnits).toLocaleString()} وحدة`
    },
    {
      label: "الإيرادات المطلوبة:",
      value: formatCurrency(targetProfitRevenue)
    }
  ], [targetProfit, targetProfitUnits, targetProfitRevenue]);

  return (
    <div className="bg-primary/5 rounded-lg p-4">
      <h3 className="font-medium mb-2">تحليل الربح المستهدف</h3>
      <div className="space-y-2 text-sm">
        {targetAnalysisData.map((item, index) => (
          <div key={`analysis-${index}`} className="flex justify-between">
            <span>{item.label}</span>
            <span className="font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
