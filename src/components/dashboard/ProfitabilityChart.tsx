
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernBarChart } from "@/components/charts/ModernBarChart";
import { formatCurrency } from "@/utils/calculationUtils";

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
    <Card className="dashboard-card">
      <CardHeader className="dashboard-card-header">
        <CardTitle className="dashboard-card-title">تحليل الربحية</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartThemeProvider>
          <div className="h-64">
            <ModernBarChart
              data={data}
              dataKey="value"
              barShape="rounded"
              colorScheme="success"
              formatter={formatCurrency}
            />
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
