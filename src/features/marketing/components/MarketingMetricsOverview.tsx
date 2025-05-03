
import React from "react";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { BusinessMetricsResults } from "@/utils/calculationUtils";

interface MarketingMetricsOverviewProps {
  results: BusinessMetricsResults;
}

export const MarketingMetricsOverview: React.FC<MarketingMetricsOverviewProps> = ({ results }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <OverviewCard
        title="إجمالي تكاليف التسويق"
        value={results.totalMarketingCost}
        type="warning"
      />
      <OverviewCard
        title="تكلفة الإعلانات"
        value={results.totalAdvertisingCost}
        type="default"
      />
      <OverviewCard
        title="نسبة التسويق من المبيعات"
        value={(results.totalMarketingCost / results.totalMonthlySales) * 100}
        formatter={(value) => `${value.toFixed(1)}%`}
        type="success"
      />
      <OverviewCard
        title="العائد على الإنفاق التسويقي"
        value={(results.monthlyProfit / results.totalMarketingCost)}
        formatter={(value) => `${value.toFixed(2)}x`}
        type={results.monthlyProfit > 0 ? "success" : "danger"}
      />
    </div>
  );
};
