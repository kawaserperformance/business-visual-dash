
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "@/utils/calculationUtils";
import { InfoIcon } from "lucide-react";
import { BusinessInformation } from "@/types/business-info";

interface CostTrendsChartProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  businessInfo?: BusinessInformation | null;
  isUsingStoredData?: boolean;
}

export function CostTrendsChart({ 
  businessParams, 
  results,
  businessInfo = null,
  isUsingStoredData = false
}: CostTrendsChartProps) {
  // تحديد معدل نمو الإيرادات المتوقع من بيانات النشاط التجاري
  const revenueGrowth = businessInfo?.financialPlan.expectedRevenueGrowth || 5;
  
  // توليد بيانات الاتجاهات على مدى 12 شهرًا
  const data = React.useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const monthNumber = i + 1;
      
      // حساب النمو في المبيعات بناءً على معدل النمو المتوقع
      const growthFactor = 1 + (revenueGrowth / 100) * (i / 12);
      const monthlyUnits = businessParams.monthlyUnits * growthFactor;
      
      // حساب المتغيرات المالية
      const revenue = monthlyUnits * results.sellingPrice;
      const variableCost = monthlyUnits * businessParams.unitDirectCost * (1 + businessParams.variableCostPercent / 100);
      const fixedCost = businessParams.monthlyFixedCost;
      
      // حساب الإعلانات (نسبة من الإيرادات)
      const advertisingCost = revenue * (businessParams.marketingCosts.advertisingCostPercent / 100);
      
      // إجمالي تكاليف التسويق
      const marketingCost = advertisingCost + 
                           businessParams.marketingCosts.contentProductionCost + 
                           businessParams.marketingCosts.influencerCost + 
                           businessParams.marketingCosts.marketingTeamCost;
      
      // إجمالي التكاليف
      const totalCost = fixedCost + variableCost + marketingCost;
      
      // الربح
      const profit = revenue - totalCost;
      
      return {
        month: monthNumber,
        revenue,
        totalCost,
        fixedCost,
        variableCost,
        marketingCost,
        profit
      };
    });
  }, [
    businessParams.monthlyFixedCost, 
    businessParams.monthlyUnits,
    businessParams.unitDirectCost,
    businessParams.variableCostPercent,
    businessParams.marketingCosts,
    results.sellingPrice,
    revenueGrowth
  ]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>اتجاهات التكاليف والإيرادات - توقع 12 شهر</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={data}
                margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 20,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="month" 
                  label={{ 
                    value: 'الشهر', 
                    position: 'insideBottomRight', 
                    offset: -10
                  }}
                />
                <YAxis 
                  tickFormatter={(value) => formatCurrency(value)} 
                  label={{ 
                    value: 'القيمة (ريال)', 
                    angle: -90, 
                    position: 'insideLeft'
                  }}
                />
                <Tooltip 
                  formatter={(value) => formatCurrency(Number(value))}
                  labelFormatter={(value) => `الشهر: ${value}`}
                />
                <Legend verticalAlign="top" height={36} />
                <Line
                  name="الإيرادات"
                  type="monotone"
                  dataKey="revenue"
                  stroke="#4caf50"
                  strokeWidth={2}
                  activeDot={{ r: 8 }}
                />
                <Line
                  name="إجمالي التكاليف"
                  type="monotone"
                  dataKey="totalCost"
                  stroke="#f44336"
                  strokeWidth={2}
                />
                <Line
                  name="الربح"
                  type="monotone"
                  dataKey="profit"
                  stroke="#2196f3"
                  strokeWidth={2}
                />
                <Line
                  name="التكاليف الثابتة"
                  type="monotone"
                  dataKey="fixedCost"
                  stroke="#ff9800"
                  strokeDasharray="5 5"
                />
                <Line
                  name="تكاليف التسويق"
                  type="monotone"
                  dataKey="marketingCost"
                  stroke="#9c27b0"
                  strokeDasharray="3 3"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <InfoIcon className="h-10 w-10 text-muted-foreground mb-2" />
              <h3 className="font-medium">لا توجد بيانات كافية</h3>
              <p className="text-muted-foreground text-sm">قم بإدخال بيانات التكاليف والإيرادات لعرض الاتجاهات</p>
            </div>
          )}
        </div>
        
        {isUsingStoredData && businessInfo && (
          <div className="mt-4 pt-4 border-t text-sm">
            <p className="text-muted-foreground">
              معدل النمو المتوقع: {revenueGrowth}% سنوياً (بناءً على البيانات المُدخلة)
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
