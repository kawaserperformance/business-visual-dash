
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { chartCurrencyFormatter } from "@/utils/formatting/formatters";
import { CalculationResults } from "@/utils/types/business";

interface BreakEvenChartProps {
  data: any[];
  breakEvenPoint: number;
  results: CalculationResults; // Add results prop for additional data
}

export function BreakEvenChart({ data, breakEvenPoint, results }: BreakEvenChartProps) {
  const formatYAxis = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`;
    }
    return value.toString();
  };

  // Calculate the target units for reference line if target profit is set
  const showTargetProfit = results.targetProfitUnits !== undefined && results.targetProfitUnits > 0;

  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>تحليل نقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartThemeProvider>
          <div className="h-96">
            <ModernLineChart
              data={data}
              xAxisDataKey="units"
              xAxisLabel="الوحدات المنتجة"
              yAxisLabel="القيمة (ريال)"
              referenceLine={Math.round(breakEvenPoint)}
              referenceLabel="نقطة التعادل"
              secondReferenceLine={showTargetProfit ? Math.round(results.targetProfitUnits!) : undefined}
              secondReferenceLabel={showTargetProfit ? "الربح المستهدف" : undefined}
              lines={[
                {
                  dataKey: "fixedCost",
                  name: "التكاليف الثابتة",
                  isArea: true,
                  opacity: 0.1,
                  colorIndex: 0,
                },
                {
                  dataKey: "totalCost",
                  name: "إجمالي التكاليف",
                  strokeWidth: 2,
                  colorIndex: 2,
                },
                {
                  dataKey: "revenue",
                  name: "الإيرادات",
                  strokeWidth: 2,
                  colorIndex: 4,
                },
                {
                  dataKey: "profit", 
                  name: "الربح",
                  colorIndex: 3,
                  isArea: true,
                  opacity: 0.2,
                }
              ]}
              formatter={chartCurrencyFormatter}
            />
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
}
