
import React, { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { BreakEvenChart } from "@/components/dashboard/BreakEvenChart";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { ProfitabilityChart } from "@/components/dashboard/ProfitabilityChart";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { InputForm } from "@/components/dashboard/InputForm";
import {
  BusinessParams,
  calculateBusinessMetrics,
  generateBreakEvenChartData,
  generateCostBreakdownData,
  generateMarketingCostData,
} from "@/utils/calculationUtils";

const Index = () => {
  // Initial business parameters based on the provided data
  const [businessParams, setBusinessParams] = useState<BusinessParams>({
    monthlyUnits: 1000,
    unitDirectCost: 3500,
    monthlyFixedCost: 60000,
    profitMargin: 0.3,
    variableCostMargin: 0.1,
    marketingCosts: {
      advertisingCost: 20000,
      advertisingTaxRate: 0.14,
      contentProductionCost: 15000,
      influencerCost: 30000,
      marketingTeamCost: 25000,
    },
  });

  // Calculate results based on current parameters
  const results = calculateBusinessMetrics(businessParams);

  // Generate chart data
  const breakEvenChartData = generateBreakEvenChartData(businessParams, results);
  const costBreakdownData = generateCostBreakdownData(businessParams, results);
  const marketingCostData = generateMarketingCostData(businessParams, results);

  // Update business parameters handler
  const handleUpdateParams = (params: BusinessParams) => {
    setBusinessParams(params);
  };

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">لوحة تحليل الأعمال</h2>
        
        {/* Key metrics overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <OverviewCard
            title="إجمالي المبيعات الشهرية"
            value={results.totalMonthlySales}
            type="success"
          />
          <OverviewCard
            title="إجمالي التكاليف الشهرية"
            value={results.totalMonthlyCost}
            type="warning"
          />
          <OverviewCard
            title="الربح الشهري"
            value={results.monthlyProfit}
            type={results.monthlyProfit >= 0 ? "success" : "danger"}
          />
          <OverviewCard
            title="نقطة التعادل (وحدات)"
            value={results.breakEvenUnits}
            formatter={(value) => Math.ceil(value).toString()}
          />
        </div>
        
        {/* Input form */}
        <InputForm
          businessParams={businessParams}
          onUpdateParams={handleUpdateParams}
        />
        
        {/* Charts section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <BreakEvenChart
            data={breakEvenChartData}
            breakEvenPoint={results.breakEvenUnits}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProfitabilityChart
            revenue={results.totalMonthlySales}
            costs={results.totalMonthlyCost}
            profit={results.monthlyProfit}
          />
          <CostBreakdownChart data={costBreakdownData} />
          <MarketingCostsChart data={marketingCostData} />
        </div>
        
        {/* Additional metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <OverviewCard
            title="سعر البيع للوحدة"
            value={results.sellingPrice}
          />
          <OverviewCard
            title="تكلفة الوحدة (بعد المتغيرات)"
            value={results.unitCostWithVariableMargin}
          />
          <OverviewCard
            title="إجمالي تكاليف التسويق"
            value={results.totalMarketingCost}
          />
          <OverviewCard
            title="ضريبة الإعلانات"
            value={results.advertisingTaxAmount}
          />
        </div>
        
        {/* Recommendations */}
        <RecommendationsCard
          businessParams={businessParams}
          results={results}
        />
      </div>
    </DashboardLayout>
  );
};

export default Index;
