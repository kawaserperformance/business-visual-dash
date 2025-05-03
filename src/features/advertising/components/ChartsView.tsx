
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider, { ModernChartContainer } from "@/components/charts/ChartThemeProvider";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { ModernBarChart } from "@/components/charts/ModernBarChart";
import { BudgetRow } from "../types";
import { Platform } from "../types/budget-plan";
import { formatCurrency } from "@/utils/calculationUtils";

interface ChartsViewProps {
  platforms: Platform[];
  totalBudget: number;
  budgetRows?: BudgetRow[];
}

export const ChartsView: React.FC<ChartsViewProps> = ({ platforms, totalBudget, budgetRows = [] }) => {
  // Transform data for platform distribution chart
  const platformData = platforms
    .filter(p => p.isSelected)
    .map(platform => ({
      name: platform.name,
      value: (platform.percentage / 100) * totalBudget,
    }));

  // Transform data for funnel stage distribution - using platforms data
  const funnelData = [
    { name: "الوعي", value: 0 },
    { name: "التفاعل", value: 0 },
    { name: "التحويل", value: 0 },
  ];

  // Calculate funnel distribution from platforms
  platforms
    .filter(p => p.isSelected)
    .forEach(platform => {
      const budget = (platform.percentage / 100) * totalBudget;
      funnelData[0].value += (platform.funnelStages.tofu.percentage / 100) * budget;
      funnelData[1].value += (platform.funnelStages.mofu.percentage / 100) * budget;
      funnelData[2].value += (platform.funnelStages.bofu.percentage / 100) * budget;
    });

  // Budget vs results comparison data
  const budgetVsResultsData = budgetRows && budgetRows.length > 0
    ? budgetRows.map(row => ({
        name: row.objective,
        الميزانية: row.budget,
        النتائج: row.results,
      }))
    : [];

  const formatter = (value: number) => formatCurrency(value);
  const percentageFormatter = (value: number) => `${value.toFixed(1)}%`;

  return (
    <ChartThemeProvider>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>توزيع الميزانية على المنصات</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-80">
              <ModernPieChart
                data={platformData}
                colorScheme="primary"
                formatter={formatter}
                title=""
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>توزيع الميزانية على مراحل المسار التسويقي</CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-80">
              <ModernPieChart
                data={funnelData}
                colorScheme="secondary"
                formatter={formatter}
                title=""
              />
            </div>
          </CardContent>
        </Card>

        {budgetVsResultsData.length > 0 && (
          <Card className="col-span-1 md:col-span-2">
            <CardHeader>
              <CardTitle>توزيع الميزانية مقابل النتائج</CardTitle>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="h-80">
                <ModernBarChart
                  data={budgetVsResultsData}
                  dataKey="الميزانية"
                  xAxisDataKey="name"
                  formatter={formatter}
                  title=""
                />
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </ChartThemeProvider>
  );
};
