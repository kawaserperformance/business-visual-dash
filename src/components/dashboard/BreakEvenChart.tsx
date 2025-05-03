
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend
} from "recharts";
import { formatCurrency } from "@/utils/calculationUtils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Link } from "react-router-dom";
import { InfoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BreakEvenChartProps {
  data: any[];
  breakEvenPoint: number;
  results: any;
  isUsingStoredData?: boolean;
}

export function BreakEvenChart({ data, breakEvenPoint, results, isUsingStoredData = false }: BreakEvenChartProps) {
  const isMobile = !useMediaQuery("(min-width: 768px)");

  if (!data || data.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>تحليل نقطة التعادل</CardTitle>
        </CardHeader>
        <CardContent className="h-[400px] flex flex-col items-center justify-center space-y-4 text-center p-6">
          <InfoIcon className="h-10 w-10 text-muted-foreground" />
          <div>
            <h3 className="font-bold text-lg">لا توجد بيانات كافية</h3>
            <p className="text-muted-foreground mb-4">
              يجب إضافة بيانات التكاليف والمبيعات لعرض تحليل نقطة التعادل
            </p>
            <Link to="/business-info">
              <Button>إضافة بيانات النشاط</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Find the nearest data point to break even point
  const breakEvenDataPoint = data.find(point => point.units >= breakEvenPoint) || { units: 0, revenue: 0, totalCost: 0 };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>تحليل نقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{
              top: 20,
              right: 20,
              bottom: 20,
              left: 20,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="units"
              label={{
                value: "الوحدات المباعة",
                position: "insideBottomRight",
                offset: -15,
              }}
            />
            <YAxis
              tickFormatter={(value) => formatCurrency(value)}
              label={{
                value: "القيمة (ريال)",
                angle: -90,
                position: "insideLeft",
              }}
            />
            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              labelFormatter={(value) => `عدد الوحدات: ${value}`}
            />
            <Legend verticalAlign="top" height={36} />
            <Bar
              dataKey="fixedCost"
              name="التكاليف الثابتة"
              fill="#e5e5ff"
              stackId="1"
              isAnimationActive={true}
            />
            <Bar
              dataKey="totalCost"
              name="إجمالي التكاليف"
              fill="#4c4cff"
              stackId="2"
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              name="الإيرادات"
              stroke="#00c853"
              strokeWidth={2}
              dot={!isMobile}
              isAnimationActive={true}
            />
            <Line
              type="monotone"
              dataKey="profit"
              name="الربح/الخسارة"
              stroke="#ff6b6b"
              strokeWidth={2}
              dot={!isMobile}
              isAnimationActive={true}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>

      <div className="flex flex-wrap gap-2 justify-between items-center bg-muted/20 p-4 rounded-b-lg">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">عدد الوحدات لنقطة التعادل:</p>
          <p className="font-semibold">{Math.round(results.breakEvenUnits).toLocaleString()} وحدة</p>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">إيرادات نقطة التعادل:</p>
          <p className="font-semibold">{formatCurrency(results.breakEvenRevenue)}</p>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">الربح عند المبيعات الحالية:</p>
          <p className={`font-semibold ${results.monthlyProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(results.monthlyProfit)}
          </p>
        </div>
        
        {isUsingStoredData && (
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">هامش الأمان:</p>
            <p className={`font-semibold ${(results.marginOfSafetyPercentage || 0) > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {(results.marginOfSafetyPercentage || 0).toFixed(1)}%
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
