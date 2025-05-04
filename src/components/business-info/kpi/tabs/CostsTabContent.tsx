
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { ModernBarChart } from "@/components/charts/ModernBarChart";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { formatCurrency } from "@/utils/formatting/formatters";

interface CostsTabContentProps {
  kpiData: any;
}

export const CostsTabContent: React.FC<CostsTabContentProps> = ({ kpiData }) => {
  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>توزيع التكاليف</CardTitle>
            <CardDescription>نسب توزيع التكاليف الشهرية حسب النوع</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ModernPieChart
              data={kpiData.costBreakdownData}
              dataKey="value"
              nameKey="name"
              formatter={(value) => formatCurrency(value)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>تحليل التكاليف الشهرية</CardTitle>
            <CardDescription>مقارنة التكاليف الشهرية على مدار الفترات الزمنية</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ModernBarChart
              data={kpiData.monthlyCostData}
              xAxisDataKey="name"
              bars={[
                { dataKey: "التكاليف الثابتة", colorKey: "primary" },
                { dataKey: "التكاليف المتغيرة", colorKey: "secondary" },
                { dataKey: "تكاليف التسويق", colorKey: "accent" }
              ]}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>تطور التكاليف على مدار الزمن</CardTitle>
          <CardDescription>عرض لتطور كافة أنواع التكاليف مع نمو النشاط التجاري</CardDescription>
        </CardHeader>
        <CardContent className="h-[300px]">
          <ModernLineChart
            data={kpiData.salesTrendData}
            xAxisDataKey="month"
            lines={[
              { dataKey: "sales", name: "المبيعات", colorKey: "primary" },
              { dataKey: "profit", name: "الأرباح", colorKey: "green" }
            ]}
          />
        </CardContent>
      </Card>
    </>
  );
};
