
import React, { useMemo, memo } from "react";
import { 
  ComposedChart, ResponsiveContainer 
} from "recharts";
import { useChartTheme, GradientPack } from "./ChartThemeProvider";
import ChartAxes from "./ChartAxes";
import ChartLineRenderer from "./ChartLineRenderer";
import ChartLegendTooltip from "./ChartLegendTooltip";
import { LineDataConfig } from "./LineConfigs";
import { chartCurrencyFormatter } from "@/utils/formatting/formatters";
import { useResponsive } from "@/hooks/use-responsive";

// استيراد chartColors من ChartThemeProvider
import { chartColors } from "./ChartThemeProvider";

type ModernLineChartProps = {
  data: any[];
  lines: LineDataConfig[];
  className?: string;
  formatter?: (value: number, name?: string) => string;
  tooltipFormatter?: (value: any) => string;
  xAxisDataKey?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  title?: string;
  colorScheme?: keyof typeof chartColors;
  referenceLine?: number;
  referenceLabel?: string;
  secondReferenceLine?: number;
  secondReferenceLabel?: string;
};

export const ModernLineChart = memo(function ModernLineChart({
  data,
  lines,
  className,
  formatter = chartCurrencyFormatter,
  tooltipFormatter,
  xAxisDataKey = "name",
  xAxisLabel,
  yAxisLabel,
  title,
  colorScheme = "primary",
  referenceLine,
  referenceLabel,
  secondReferenceLine,
  secondReferenceLabel,
}: ModernLineChartProps) {
  const { colors, isDarkMode } = useChartTheme();
  const { isMobile, isTablet } = useResponsive();
  
  // تحديد ما إذا كانت الشاشة صغيرة (إما هاتف أو جهاز لوحي)
  const isSmallScreen = isMobile || isTablet;
  
  // تحسين البيانات للشاشات الصغيرة باستخدام useMemo لتجنب إعادة الحساب
  const optimizedData = useMemo(() => {
    if (isMobile && data.length > 8) {
      // للشاشات الصغيرة ذات نقاط البيانات الكثيرة، نقلل عن طريق تخطي العناصر
      return data.filter((_, index) => index % 3 === 0);
    }
    if (isTablet && data.length > 12) {
      // للأجهزة اللوحية، نستخدم تقليلًا أقل حدة
      return data.filter((_, index) => index % 2 === 0);
    }
    return data;
  }, [data, isMobile, isTablet]);

  // حساب الهوامش بناءً على حجم الشاشة
  const chartMargins = useMemo(() => {
    if (isMobile) {
      return { top: 5, right: 5, left: 5, bottom: 16 };
    } else if (isTablet) {
      return { top: 10, right: 10, left: 10, bottom: 25 };
    } else {
      return { top: 20, right: 30, left: 20, bottom: 40 };
    }
  }, [isMobile, isTablet]);

  // حجم خط العنوان الديناميكي
  const titleClass = useMemo(() => {
    if (isMobile) return "text-xs font-semibold mb-1";
    if (isTablet) return "text-sm font-semibold mb-2";
    return "text-base lg:text-lg font-semibold mb-4";
  }, [isMobile, isTablet]);

  // دعم RTL باستخدام CSS بدلاً من الخاصية المباشرة
  const rtlStyles: React.CSSProperties = {
    direction: 'rtl',
    textAlign: 'right'
  };

  // Format tooltip if formatter is provided
  const formatTooltip = tooltipFormatter || formatter;

  return (
    <div className={`w-full h-full ${className}`} style={rtlStyles}>
      {title && <h3 className={`${titleClass} text-right`}>{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={optimizedData}
          margin={chartMargins}
        >
          <defs>
            {Object.entries(colors.gradients).map(([key, value]) => (
              <GradientPack key={key} id={key} colors={value} />
            ))}
          </defs>
          
          {/* محاور المخطط */}
          <ChartAxes 
            xAxisDataKey={xAxisDataKey}
            xAxisLabel={xAxisLabel}
            yAxisLabel={yAxisLabel}
            isDarkMode={isDarkMode}
            isSmallScreen={isSmallScreen}
            referenceLine={referenceLine}
            referenceLabel={referenceLabel}
            secondReferenceLine={secondReferenceLine}
            secondReferenceLabel={secondReferenceLabel}
          />
          
          {/* وسيلة إيضاح وتلميح */}
          <ChartLegendTooltip 
            isSmallScreen={isSmallScreen}
            formatter={formatTooltip}
          />
          
          {/* خطوط المخطط */}
          <ChartLineRenderer 
            lines={lines}
            colors={colors}
            isSmallScreen={isSmallScreen}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
});

export default ModernLineChart;
