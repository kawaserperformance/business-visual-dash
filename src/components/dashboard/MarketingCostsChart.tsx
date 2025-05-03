
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { formatCurrency } from "@/utils/calculationUtils";

interface MarketingCostsChartProps {
  data: {
    name: string;
    value: number;
    color: string;
  }[];
}

export function MarketingCostsChart({ data }: MarketingCostsChartProps) {
  const totalCost = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>تحليل تكاليف التسويق</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartThemeProvider>
          <div className="h-64 sm:h-72 md:h-80">
            <ModernPieChart
              data={data}
              colorScheme="secondary"
              formatter={(value) => formatCurrency(value)}
              type="donut"
            />
          </div>
          <div className="mt-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">إجمالي تكاليف التسويق</p>
              <p className="text-2xl font-bold">{formatCurrency(totalCost)} ريال</p>
            </div>
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
