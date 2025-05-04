
import React from "react";
import { Card } from "@/components/ui/card";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { ModernProgressBar } from "@/components/charts/ModernProgressBar";
import { formatCurrency } from "@/utils/formatting/formatters";
import { CalculationResults } from "@/utils/calculationUtils";

interface ProfitabilityTabContentProps {
  salesTrendData: Array<{ month: string; sales: number; profit: number }>;
  profitMargin: number;
  calculationResults: CalculationResults;
}

export const ProfitabilityTabContent: React.FC<ProfitabilityTabContentProps> = ({
  salesTrendData,
  profitMargin,
  calculationResults
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-4">
        <h3 className="text-lg font-semibold mb-4">اتجاه الربحية</h3>
        <div className="h-64">
          <ModernLineChart 
            data={salesTrendData}
            xAxisDataKey="month"
            lines={[
              { dataKey: "profit", name: "الربح", colorKey: "success" }
            ]}
            tooltipFormatter={(value) => formatCurrency(value)}
          />
        </div>
      </Card>
      
      <Card className="p-4">
        <h3 className="text-lg font-semibold mb-4">هامش الربح</h3>
        <div className="pt-6">
          <ModernProgressBar 
            value={profitMargin}
            label={`${profitMargin.toFixed(1)}%`}
            description="هامش الربح من إجمالي المبيعات"
            thresholds={[
              { value: 15, color: "bg-red-500" },
              { value: 25, color: "bg-yellow-500" },
              { value: 35, color: "bg-green-500" },
            ]}
          />
        </div>
        
        <div className="mt-8 grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-sm text-muted-foreground">العائد على الاستثمار</p>
            <p className="text-xl font-bold text-green-600">{calculationResults.roi.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">فترة الاسترداد</p>
            <p className="text-xl font-bold">
              {calculationResults.paybackPeriodMonths.toFixed(1)} شهر
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};
