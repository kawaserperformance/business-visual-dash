
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { chartCurrencyFormatter } from "@/utils/formatting/formatters";

interface MarketingCostsChartProps {
  data: {
    name: string;
    value: number;
    color?: string;
  }[];
}

export function MarketingCostsChart({ data }: MarketingCostsChartProps) {
  const totalCost = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="overflow-hidden h-full">
      <CardHeader className="pb-1 md:pb-2">
        <CardTitle className="text-base md:text-xl">تحليل تكاليف التسويق</CardTitle>
      </CardHeader>
      <CardContent className="p-1 pt-0 md:p-6 md:pt-0">
        <ChartThemeProvider>
          <div className="h-[220px] sm:h-[250px] md:h-[290px]" dir="rtl">
            <ModernPieChart
              data={data}
              colorScheme="secondary"
              formatter={chartCurrencyFormatter}
              type="donut"
            />
          </div>
          <div className="mt-1 md:mt-4">
            <div className="text-center">
              <p className="text-xs sm:text-sm text-muted-foreground">إجمالي تكاليف التسويق</p>
              <p className="text-base sm:text-lg md:text-2xl font-bold">{chartCurrencyFormatter(totalCost)}</p>
            </div>
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
