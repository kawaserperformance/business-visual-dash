
import React, { useMemo } from "react";
import { 
  ComposedChart, ResponsiveContainer 
} from "recharts";
import { useChartTheme, GradientPack } from "./ChartThemeProvider";
import ChartAxes from "./ChartAxes";
import ChartLineRenderer from "./ChartLineRenderer";
import ChartLegendTooltip from "./ChartLegendTooltip";
import { LineDataConfig, getDefaultProps } from "./LineConfigs";
import { chartCurrencyFormatter } from "@/utils/formatting/formatters";
import { useResponsive } from "@/hooks/use-responsive";

type ModernLineChartProps = {
  data: any[];
  lines: LineDataConfig[];
  className?: string;
  formatter?: (value: number, name?: string) => string;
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

// استيراد chartColors من ChartThemeProvider بدون إنشاء تبعية دائرية
import { chartColors } from "./ChartThemeProvider";

export const ModernLineChart: React.FC<ModernLineChartProps> = ({
  data,
  lines,
  className,
  formatter = chartCurrencyFormatter,
  xAxisDataKey = "name",
  xAxisLabel,
  yAxisLabel,
  title,
  colorScheme = "primary",
  referenceLine,
  referenceLabel,
  secondReferenceLine,
  secondReferenceLabel,
}) => {
  const { colors, isDarkMode } = useChartTheme();
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  // تحديد ما إذا كانت الشاشة صغيرة (إما هاتف أو جهاز لوحي)
  const isSmallScreen = isMobile || isTablet;
  
  // تحسين البيانات للشاشات الصغيرة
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

  // دعم RTL باستخدام CSS بدلاً من الخاصية المباشرة
  const rtlStyles: React.CSSProperties = {
    direction: 'rtl',
    textAlign: 'right'
  };

  // حجم خط العنوان الديناميكي
  const titleClass = isMobile ? "text-xs font-semibold mb-1" : 
                    isTablet ? "text-sm font-semibold mb-2" :
                    "text-base lg:text-lg font-semibold mb-4";

  return (
    <div className={`w-full h-full ${className}`} style={rtlStyles}>
      {title && <h3 className={`${titleClass} text-right`}>{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={optimizedData}
          margin={chartMargins}
        >
          <defs>
            {Object.entries(colors.gradients).map(([key, value], index) => (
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
            formatter={formatter}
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
};

export default ModernLineChart;
