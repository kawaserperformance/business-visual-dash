
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { BreakEvenChart } from "@/components/dashboard/BreakEvenChart";
import { calculateBusinessMetrics, generateBreakEvenChartData } from "@/utils/calculationUtils";

export default function BreakEven() {
  const businessParams = {
    monthlyUnits: 1000,
    unitDirectCost: 3500,
    monthlyFixedCost: 60000,
    profitMargin: 0.3,
    variableCostMargin: 0.1,
    marketingCosts: {
      advertisingCostPercentage: 10, // Using percentage instead of fixed cost
      advertisingTaxRate: 0.14,
      contentProductionCost: 15000,
      influencerCost: 30000,
      marketingTeamCost: 25000,
    },
  };

  const results = calculateBusinessMetrics(businessParams);
  const breakEvenChartData = generateBreakEvenChartData(businessParams, results);

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">تحليل نقطة التعادل</h2>
        <BreakEvenChart 
          data={breakEvenChartData} 
          breakEvenPoint={results.breakEvenUnits} 
        />
      </div>
    </DashboardLayout>
  );
}
