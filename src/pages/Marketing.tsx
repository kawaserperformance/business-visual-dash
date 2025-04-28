
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { generateMarketingCostData, calculateBusinessMetrics, BusinessParams } from "@/utils/calculationUtils";

export default function Marketing() {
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
  });

  const results = calculateBusinessMetrics(businessParams);
  const marketingCostData = generateMarketingCostData(businessParams, results);

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">تحليل التسويق</h2>
        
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
                    تشكل تكاليف الإعلانات {((results.totalAdvertisingCost / results.totalMarketingCost) * 100).toFixed(1)}% 
                    من إجمالي ميزانية التسويق
                  </li>
                  <li>
                    تكلفة المؤثرين تمثل {((businessParams.marketingCosts.influencerCost / results.totalMarketingCost) * 100).toFixed(1)}% 
                    من الميزانية التسويقية
                  </li>
                  <li>
                    تكلفة إنتاج المحتوى تشكل {((businessParams.marketingCosts.contentProductionCost / results.totalMarketingCost) * 100).toFixed(1)}% 
                    من الميزانية
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-lg mb-2">التوصيات</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>
                    {results.monthlyProfit > 0 
                      ? "زيادة الاستثمار في القنوات التسويقية الأكثر فعالية"
                      : "إعادة توزيع الميزانية التسويقية للتركيز على القنوات الأكثر فعالية"}
                  </li>
                  <li>
                    {businessParams.marketingCosts.influencerCost > results.totalAdvertisingCost
                      ? "مراجعة تكلفة المؤثرين وتقييم العائد على الاستثمار"
                      : "تحسين استراتيجية التعاون مع المؤثرين"}
                  </li>
                  <li>تطوير استراتيجية محتوى فعالة لتقليل تكاليف الإنتاج</li>
                  <li>قياس أداء كل قناة تسويقية بشكل منفصل لتحسين العائد على الاستثمار</li>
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
    </DashboardLayout>
  );
}
