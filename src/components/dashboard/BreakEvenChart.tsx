
import React, { memo, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, ResponsiveContainer, ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { formatCurrency } from "@/utils/calculationUtils";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Link } from "react-router-dom";
import { InfoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModernLineChart } from "../charts/ModernLineChart";
import ChartThemeProvider, { useChartTheme } from "../charts/ChartThemeProvider";
import { LineDataConfig } from "../charts/LineConfigs";
import { useResponsive } from "@/hooks/use-responsive";

interface BreakEvenChartProps {
  data: any[];
  breakEvenPoint: number;
  results: any;
  isUsingStoredData?: boolean;
}

// مكون يعرض ملخص نتائج نقطة التعادل
const BreakEvenSummary = memo(({ results, isUsingStoredData }: { results: any; isUsingStoredData?: boolean }) => {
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
    <div className="flex flex-wrap gap-2 justify-between items-center bg-muted/20 p-4 rounded-b-lg">
      {summaryItems.map((item, index) => (
        <div key={`summary-${index}`} className="space-y-1">
          <p className="text-sm text-muted-foreground">{item.label}</p>
          <p className={`font-semibold ${item.className}`}>{item.value}</p>
        </div>
      ))}
    </div>
  );
});
BreakEvenSummary.displayName = "BreakEvenSummary";

// مكون يعرض حالة عدم توفر البيانات
const NoDataState = memo(() => (
  <div className="h-[400px] flex flex-col items-center justify-center space-y-4 text-center p-6">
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
  </div>
));
NoDataState.displayName = "NoDataState";

// المكون الرئيسي للرسم البياني
function BreakEvenChartComponent({ data, breakEvenPoint, results, isUsingStoredData = false }: BreakEvenChartProps) {
  const { isMobile, isTablet } = useResponsive();
  const { colors } = useChartTheme();

  // التحقق من وجود بيانات كافية
  if (!data || data.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>تحليل نقطة التعادل</CardTitle>
        </CardHeader>
        <CardContent>
          <NoDataState />
        </CardContent>
      </Card>
    );
  }

  // تكوين خطوط الرسم البياني
  const chartLines = useMemo((): LineDataConfig[] => [
    { 
      dataKey: "revenue", 
      name: "الإيرادات", 
      color: colors.success[0], 
      strokeWidth: 2,
      type: "monotone" 
    },
    { 
      dataKey: "totalCost", 
      name: "إجمالي التكاليف", 
      color: colors.accent[0], 
      strokeWidth: 2,
      type: "monotone" 
    },
    { 
      dataKey: "fixedCost", 
      name: "التكاليف الثابتة", 
      color: colors.accent[2], 
      strokeWidth: 1.5,
      type: "monotone",
      isArea: true,
      opacity: 0.2
    },
    { 
      dataKey: "profit", 
      name: "الربح/الخسارة", 
      color: colors.danger[0], 
      strokeWidth: 1.5,
      type: "monotone",
      strokeDasharray: "3 3"
    },
  ], [colors]);

  // إضافة خط مرجعي لنقطة التعادل
  const referenceLineValue = breakEvenPoint;
  const referenceLineLabel = `نقطة التعادل (${Math.round(breakEvenPoint)} وحدة)`;

  return (
    <Card className="w-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="border-b">
        <CardTitle className="text-lg sm:text-xl">تحليل نقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent className="p-4 h-[400px]">
        <ModernLineChart
          data={data}
          lines={chartLines}
          xAxisDataKey="units"
          xAxisLabel={isMobile ? undefined : "الوحدات المباعة"}
          yAxisLabel={isMobile ? undefined : "القيمة (ريال)"}
          formatter={formatCurrency}
          referenceLine={referenceLineValue}
          referenceLabel={referenceLineLabel}
        />
      </CardContent>
      <BreakEvenSummary results={results} isUsingStoredData={isUsingStoredData} />
    </Card>
  );
}

// تصدير المكون مع استخدام memo لتحسين الأداء
export const BreakEvenChart = memo(BreakEvenChartComponent);
