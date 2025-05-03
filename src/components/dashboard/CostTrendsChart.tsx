
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { chartCurrencyFormatter } from "@/utils/formatting/formatters";

interface CostTrendsChartProps {
  businessParams: BusinessParams;
  results: CalculationResults;
}

export function CostTrendsChart({ businessParams, results }: CostTrendsChartProps) {
  // Generate monthly trend data based on actual metrics from the business context
  const generateTrendData = () => {
    const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"];
    
    // Start with base values from the actual user inputs
    const fixedCost = businessParams.monthlyFixedCost;
    const variableCostPerUnit = businessParams.unitDirectCost * (1 + businessParams.variableCostMargin);
    const marketingCost = results.totalMarketingCost;
    
    // Generate trend data with growth patterns based on actual values
    return months.map((month, index) => {
      // Expected growth in units over time (5% monthly increase)
      const monthlyUnits = businessParams.monthlyUnits * (1 + (index * 0.05));
      
      // Calculate variable cost based on projected units and actual unit cost
      const variableCost = variableCostPerUnit * monthlyUnits;
      
      // Add small fluctuations to represent real-world variations
      const randomFactor = 0.95 + (Math.random() * 0.1); // Random between 0.95 and 1.05
      
      // Calculate total cost for this month
      const monthFixedCost = fixedCost * (1 + (index * 0.01)); // Slight increase in fixed costs
      const monthMarketingCost = marketingCost * (1 + (index * 0.02)); // Marketing costs increase slightly faster
      const monthVariableCost = variableCost * randomFactor;
      const totalCost = monthFixedCost + monthVariableCost + monthMarketingCost;
      
      return {
        month,
        "التكاليف الثابتة": monthFixedCost,
        "التكاليف المتغيرة": monthVariableCost,
        "تكاليف التسويق": monthMarketingCost,
        "إجمالي التكاليف": totalCost
      };
    });
  };

  const data = generateTrendData();

  return (
    <Card>
      <CardHeader>
        <CardTitle>اتجاهات التكاليف (بناءً على بياناتك الفعلية)</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartThemeProvider>
          <div className="h-80">
            <ModernLineChart
              data={data}
              xAxisDataKey="month"
              lines={[
                {
                  dataKey: "التكاليف الثابتة",
                  colorIndex: 0,
                  dot: { r: 3 },
                  activeDot: { r: 5 },
                },
                {
                  dataKey: "التكاليف المتغيرة",
                  colorIndex: 2,
                  dot: { r: 3 },
                  activeDot: { r: 5 },
                },
                {
                  dataKey: "تكاليف التسويق",
                  colorIndex: 1,
                  dot: { r: 3 },
                  activeDot: { r: 5 },
                },
                {
                  dataKey: "إجمالي التكاليف",
                  colorIndex: 4,
                  strokeWidth: 3,
                  dot: { r: 4 },
                  activeDot: { r: 6 },
                }
              ]}
              formatter={chartCurrencyFormatter}
            />
          </div>
        </ChartThemeProvider>
        <p className="text-sm text-muted-foreground text-center mt-3">
          * تم إنشاء هذا التوقع بناءً على البيانات الفعلية التي أدخلتها، مع تطبيق معدلات نمو تقريبية.
        </p>
      </CardContent>
    </Card>
  );
}
