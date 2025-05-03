
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernBarChart } from "@/components/charts/ModernBarChart";
import { formatCurrency } from "@/utils/formatting/formatters";

interface ProfitabilityChartProps {
  revenue: number;
  costs: number;
  profit: number;
}

export function ProfitabilityChart({
  revenue,
  costs,
  profit,
}: ProfitabilityChartProps) {
  const data = [
    {
      name: "الإيرادات",
      value: revenue,
    },
    {
      name: "التكاليف",
      value: costs,
    },
    {
      name: "الربح",
      value: profit,
    },
  ];

  return (
    <Card className="dashboard-card h-full">
      <CardHeader className="dashboard-card-header pb-1 md:pb-2">
        <CardTitle className="dashboard-card-title text-base md:text-xl">تحليل الربحية</CardTitle>
      </CardHeader>
      <CardContent className="p-1 pt-0 md:p-6 md:pt-0">
        <ChartThemeProvider>
          <div className="h-[220px] sm:h-[250px] md:h-[280px]" dir="rtl">
            <ModernBarChart
              data={data}
              dataKey="value"
              barShape="rounded"
              colorScheme="success"
              formatter={(value) => formatCurrency(value)}
            />
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
