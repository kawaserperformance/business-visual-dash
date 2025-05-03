
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { 
  generateMarketingCostData, 
  calculateBusinessMetrics, 
  BusinessParams,
  FunnelDistribution,
  formatCurrency
} from "@/utils/calculationUtils";
import { SavedPlansWidget } from "@/features/advertising/components/SavedPlansWidget";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { FunnelBudgetDistribution } from "@/features/advertising/components/FunnelBudgetDistribution";

export default function Marketing() {
  const [funnelDistribution, setFunnelDistribution] = useState<FunnelDistribution>({
    tofu: 40,
    mofu: 40,
    bofu: 20
  });
  
  const [businessParams] = React.useState<BusinessParams>({
    monthlyUnits: 1000,
    unitDirectCost: 3500,
    monthlyFixedCost: 60000,
    profitMargin: 0.3,
    variableCostMargin: 0.1,
    marketingCosts: {
      advertisingCostPercentage: 10,
      advertisingTaxRate: 0.14,
      contentProductionCost: 15000,
      influencerCost: 30000,
      marketingTeamCost: 25000,
    },
    funnelDistribution: {
      tofu: 40,
      mofu: 40,
      bofu: 20
    }
  });
  
  // Update funnel distribution in business params when it changes
  React.useEffect(() => {
    businessParams.funnelDistribution = funnelDistribution;
  }, [funnelDistribution, businessParams]);

  const navigate = useNavigate();
  const results = calculateBusinessMetrics(businessParams);
  const marketingCostData = generateMarketingCostData(businessParams, results);

  const handleFunnelDistributionChange = (stage: "tofu" | "mofu" | "bofu", value: number) => {
    setFunnelDistribution(prev => {
      // Calculate how much we're changing this stage by
      const change = value - prev[stage];
      
      // If the change is 0, don't do anything
      if (change === 0) return prev;
      
      // Get the other two stages
      const otherStages = ["tofu", "mofu", "bofu"].filter(s => s !== stage) as Array<"tofu" | "mofu" | "bofu">;
      
      // Calculate the total of the other two stages
      const otherTotal = otherStages.reduce((total, s) => total + prev[s], 0);
      
      if (otherTotal === 0) {
        // If other stages are 0, set this stage to value and leave others at 0
        return { ...prev, [stage]: value };
      }
      
      // Calculate the proportion to distribute the change among other stages
      const proportions = otherStages.map(s => prev[s] / otherTotal);
      
      // Calculate new values for other stages
      const newOtherValues = otherStages.map(s => {
        const proportion = prev[s] / otherTotal;
        // Decrease by proportion of change
        return Math.max(0, prev[s] - (change * proportion));
      });
      
      // Create new distribution
      return {
        ...prev,
        [stage]: value,
        [otherStages[0]]: newOtherValues[0],
        [otherStages[1]]: newOtherValues[1]
      };
    });
  };

  const validationError = funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu !== 100
    ? "مجموع نسب توزيع القمع التسويقي يجب أن تكون 100%"
    : null;

  // Prepare data for the funnel chart
  const funnelChartData = [
    { 
      name: "الوعي (TOFU)",
      value: results.funnelBudget?.tofu || 0
    },
    {
      name: "الاهتمام (MOFU)",
      value: results.funnelBudget?.mofu || 0
    },
    {
      name: "التحويل (BOFU)",
      value: results.funnelBudget?.bofu || 0
    }
  ];

  return (
    <div dir="rtl" className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">تحليل التسويق</h2>
        <div className="space-x-2 rtl:space-x-reverse">
          <Button onClick={() => navigate("/ad-budget-allocation")} variant="outline">
            تخطيط ميزانية الإعلانات
          </Button>
          <Button onClick={() => navigate("/budget-planner")} variant="default">
            التخطيط التفصيلي للميزانية
          </Button>
        </div>
      </div>
      
      {/* Marketing metrics overview */}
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Funnel Budget Distribution */}
        <div className="lg:col-span-2">
          <FunnelBudgetDistribution 
            totalBudget={results.totalMarketingCost}
            funnelDistribution={funnelDistribution}
            onDistributionChange={handleFunnelDistributionChange}
            validationError={validationError}
          />
        </div>
        
        {/* Saved Plans Widget */}
        <SavedPlansWidget />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Marketing Costs Chart */}
        <MarketingCostsChart data={marketingCostData} />
        
        {/* Marketing Analysis Card */}
        <Card>
          <CardHeader>
            <CardTitle>تحليل الأداء التسويقي</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-medium text-lg mb-2">تحليل التكاليف</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  ميزانية التوعية (TOFU): {formatCurrency(results.funnelBudget?.tofu || 0)} 
                  ({funnelDistribution.tofu}% من الميزانية)
                </li>
                <li>
                  ميزانية الاهتمام (MOFU): {formatCurrency(results.funnelBudget?.mofu || 0)} 
                  ({funnelDistribution.mofu}% من الميزانية)
                </li>
                <li>
                  ميزانية التحويل (BOFU): {formatCurrency(results.funnelBudget?.bofu || 0)} 
                  ({funnelDistribution.bofu}% من الميزانية)
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-medium text-lg mb-2">التوصيات</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>
                  {funnelDistribution.tofu < 30 
                    ? "زيادة الميزانية المخصصة للتوعية لبناء قاعدة جمهور أوسع"
                    : "نسبة ميزانية التوعية مناسبة لبناء الوعي بالعلامة التجارية"}
                </li>
                <li>
                  {funnelDistribution.mofu < 20
                    ? "زيادة الميزانية المخصصة لمرحلة الاهتمام لتحسين تفاعل الجمهور"
                    : "نسبة ميزانية مرحلة الاهتمام مناسبة لتعزيز تفاعل الجمهور"}
                </li>
                <li>
                  {funnelDistribution.bofu > 40
                    ? "تخفيض نسبة ميزانية التحويل وزيادة الاستثمار في المراحل العليا من القمع"
                    : "نسبة ميزانية التحويل مناسبة لتحقيق النتائج المرجوة"}
                </li>
                <li>
                  تطوير استراتيجية محتوى متكاملة تناسب كل مرحلة من مراحل القمع التسويقي
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <RecommendationsCard
        businessParams={businessParams}
        results={results}
      />
    </div>
  );
}
