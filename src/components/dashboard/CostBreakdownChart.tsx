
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
    <Card className="overflow-hidden h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg md:text-xl">تحليل التكاليف</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartThemeProvider>
          <div className="h-56 sm:h-64 md:h-72">
            <ModernPieChart
              data={data}
              type="donut"
              showPercentage={true}
              formatter={(value) => formatCurrency(value)}
              colorScheme="primary"
            />
          </div>
          <div className="mt-2 md:mt-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm text-muted-foreground">إجمالي التكاليف</p>
              <p className="text-lg sm:text-xl md:text-2xl font-bold">{formatCurrency(totalCost)} ريال</p>
            </div>
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
