
import React, { memo, useMemo } from "react";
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
import ChartThemeProvider, { useChartTheme } from "../charts/ChartThemeProvider";
import ChartAxes from "../charts/ChartAxes";
import ChartLineRenderer from "../charts/ChartLineRenderer";

interface BreakEvenChartProps {
  data: any[];
  breakEvenPoint: number;
  results: any;
  isUsingStoredData?: boolean;
}

function BreakEvenChartComponent({ data, breakEvenPoint, results, isUsingStoredData = false }: BreakEvenChartProps) {
  const isMobile = !useMediaQuery("(min-width: 768px)");
  const { isDarkMode, colors } = useChartTheme();

  // 1. 최적화: useMemo를 사용하여 데이터 계산 캐싱
  const breakEvenDataPoint = useMemo(() => {
    return data.find(point => point.units >= breakEvenPoint) || { units: 0, revenue: 0, totalCost: 0 };
  }, [data, breakEvenPoint]);

  // 2. 데이터가 없을 때의 렌더링 최적화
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

  // 3. 차트 라인 설정 최적화
  const chartLines = useMemo(() => [
    { dataKey: "revenue", name: "الإيرادات", color: colors.success[0], strokeWidth: 2 },
    { dataKey: "profit", name: "الربح/الخسارة", color: colors.danger[0], strokeWidth: 2 },
  ], [colors]);

  const chartBars = useMemo(() => [
    { dataKey: "fixedCost", name: "التكاليف الثابتة", color: colors.accent[2], stackId: "1" },
    { dataKey: "totalCost", name: "إجمالي التكاليف", color: colors.accent[0], stackId: "2" },
  ], [colors]);

  // 4. 결과 카드 요약 정보 최적화
  const summaryItems = useMemo(() => [
    {
      label: "عدد الوحدات لنقطة التعادل:",
      value: `${Math.round(results.breakEvenUnits).toLocaleString()} وحدة`,
      className: ""
    },
    {
      label: "إيرادات نقطة التعادل:",
      value: formatCurrency(results.breakEvenRevenue),
      className: ""
    },
    {
      label: "الربح عند المبيعات الحالية:",
      value: formatCurrency(results.monthlyProfit),
      className: results.monthlyProfit >= 0 ? 'text-green-600' : 'text-red-600'
    },
    ...(isUsingStoredData ? [{
      label: "هامش الأمان:",
      value: `${(results.marginOfSafetyPercentage || 0).toFixed(1)}%`,
      className: (results.marginOfSafetyPercentage || 0) > 0 ? 'text-green-600' : 'text-red-600'
    }] : [])
  ], [results, isUsingStoredData]);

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
            {/* 5. 차트 요소들 컴포넌트화 */}
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />

            {/* X/Y 축 최적화 컴포넌트 */}
            <XAxis
              dataKey="units"
              label={{
                value: "الوحدات المباعة",
                position: "insideBottomRight",
                offset: -15,
              }}
              tick={{ 
                fill: isDarkMode ? "#d1d5db" : "#4b5563", 
                fontSize: isMobile ? 8 : 11 
              }}
              axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
              tickLine={false}
              padding={{ left: 5, right: 5 }}
            />
            <YAxis
              tickFormatter={(value) => formatCurrency(value)}
              label={{
                value: "القيمة (ريال)",
                angle: -90,
                position: "insideLeft",
              }}
              tick={{ 
                fill: isDarkMode ? "#d1d5db" : "#4b5563", 
                fontSize: isMobile ? 8 : 11 
              }}
              axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
              tickLine={false}
              width={isMobile ? 35 : 60}
            />
            
            <Tooltip
              formatter={(value) => formatCurrency(Number(value))}
              labelFormatter={(value) => `عدد الوحدات: ${value}`}
              wrapperStyle={{ direction: 'rtl' }}
            />
            
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle"
              iconSize={isMobile ? 6 : 8}
              wrapperStyle={{ 
                paddingBottom: isMobile ? "4px" : "10px",
                fontSize: isMobile ? 8 : 11,
                direction: 'rtl'
              }}
            />

            {/* 바 차트 렌더링 */}
            {chartBars.map((bar, index) => (
              <Bar
                key={`bar-${bar.dataKey}`}
                dataKey={bar.dataKey}
                name={bar.name}
                fill={bar.color}
                stackId={bar.stackId}
                isAnimationActive={!isMobile}
              />
            ))}

            {/* 라인 차트 렌더링 */}
            {chartLines.map((line, index) => (
              <Line
                key={`line-${line.dataKey}`}
                type="monotone"
                dataKey={line.dataKey}
                name={line.name}
                stroke={line.color}
                strokeWidth={line.strokeWidth}
                dot={!isMobile}
                isAnimationActive={!isMobile}
              />
            ))}
          </ComposedChart>
        </ResponsiveContainer>
      </CardContent>

      <div className="flex flex-wrap gap-2 justify-between items-center bg-muted/20 p-4 rounded-b-lg">
        {summaryItems.map((item, index) => (
          <div key={`summary-${index}`} className="space-y-1">
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className={`font-semibold ${item.className}`}>{item.value}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

// 6. 메모화하여 불필요한 리렌더링 방지
export const BreakEvenChart = memo(BreakEvenChartComponent);
