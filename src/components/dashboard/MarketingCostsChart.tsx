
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
    <Card>
      <CardHeader>
        <CardTitle>تحليل تكاليف التسويق</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartThemeProvider>
          <div className="h-64">
            <ModernPieChart
              data={data}
              colorScheme="secondary"
              formatter={(value) => formatCurrency(value)}
            />
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
