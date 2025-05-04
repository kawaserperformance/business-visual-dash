
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { ModernProgressBar } from "@/components/charts/ModernProgressBar";
import { formatCurrency } from "@/utils/formatting/formatters";

interface SalesTabContentProps {
  kpiData: any;
}

export const SalesTabContent: React.FC<SalesTabContentProps> = ({ kpiData }) => {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>اتجاه المبيعات والأرباح الشهرية</CardTitle>
          <CardDescription>عرض لاتجاه المبيعات والأرباح على مدار الأشهر الماضية</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ModernLineChart
              data={kpiData.salesTrendData}
              xAxisDataKey="month"
              lines={[
                { dataKey: "sales", name: "المبيعات" },
                { dataKey: "profit", name: "الأرباح" }
              ]}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>نسبة تحقيق نقطة التعادل</CardTitle>
            <CardDescription>نسبة الوحدات المباعة من إجمالي وحدات نقطة التعادل</CardDescription>
          </CardHeader>
          <CardContent>
            <ModernProgressBar 
              value={kpiData.breakEvenProgress} 
              label={`${kpiData.breakEvenProgress.toFixed(1)}% من نقطة التعادل`}
              description={`الوحدات المطلوبة للتعادل: ${kpiData.breakEvenUnits.toFixed(0)}`}
              thresholds={[
                { value: 33, color: "#ef4444" },  // red-500
                { value: 66, color: "#f59e0b" },  // amber-500
                { value: 100, color: "#10b981" }   // green-500
              ]}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>توزيع قنوات المبيعات</CardTitle>
            <CardDescription>توزيع المبيعات حسب المصدر أو القناة</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center items-center h-[200px]">
            <div className="text-center text-muted-foreground">
              <p>سيتم إضافة بيانات قنوات المبيعات قريبًا</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
