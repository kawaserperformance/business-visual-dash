
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { ModernProgressBar } from "@/components/charts/ModernProgressBar";
import { formatCurrency, formatPercent } from "@/utils/formatting/formatters";
import { CalculationResults } from "@/utils/calculationUtils";

interface ProfitabilityTabContentProps {
  kpiData: any;
  calculationResults: CalculationResults;
}

export const ProfitabilityTabContent: React.FC<ProfitabilityTabContentProps> = ({ 
  kpiData,
  calculationResults 
}) => {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>هامش الربح</CardTitle>
          <CardDescription>نسبة هامش الربح من إجمالي المبيعات</CardDescription>
        </CardHeader>
        <CardContent>
          <ModernProgressBar
            value={kpiData.profitMargin}
            label={`${kpiData.profitMargin.toFixed(1)}%`}
            description={`الربح الشهري: ${formatCurrency(calculationResults.monthlyProfit)}`}
            thresholds={[
              { value: 15, color: "#ef4444" },  // red-500
              { value: 30, color: "#f59e0b" },  // amber-500
              { value: 100, color: "#10b981" }   // green-500
            ]}
          />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>مؤشرات الربحية الرئيسية</CardTitle>
            <CardDescription>عرض لأهم مؤشرات الربحية للنشاط التجاري</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">العائد على الاستثمار (ROI)</span>
                <span className="font-semibold">{formatPercent(25.4)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">هامش الربح الإجمالي</span>
                <span className="font-semibold">{formatPercent(kpiData.profitMargin)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">هامش الربح الصافي</span>
                <span className="font-semibold">{formatPercent(kpiData.profitMargin * 0.8)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">نسبة التكاليف إلى المبيعات</span>
                <span className="font-semibold">{formatPercent(100 - kpiData.profitMargin)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>تطور الربحية</CardTitle>
            <CardDescription>تحليل تطور الربحية على مدار الزمن</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <div className="h-full flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <p>سيتم إضافة تحليل تطور الربحية قريبًا</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
