
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { formatCurrency } from "@/utils/calculationUtils";

interface CostBreakdownChartProps {
  data: {
    name: string;
    value: number;
    color: string;
  }[];
}

export function CostBreakdownChart({ data }: CostBreakdownChartProps) {
  const totalCost = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>تحليل التكاليف</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartThemeProvider>
          <div className="h-64">
            <ModernPieChart
              data={data}
              type="donut"
              showPercentage={true}
              formatter={(value) => formatCurrency(value)}
            />
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
