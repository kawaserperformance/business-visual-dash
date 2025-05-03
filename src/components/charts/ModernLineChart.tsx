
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
import { useMediaQuery } from "@/hooks/use-media-query";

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
  secondReferenceLine?: number; // Added support for second reference line
  secondReferenceLabel?: string; // Added label for second reference line
};

// Import chartColors from ChartThemeProvider without creating circular dependency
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
  
  // Use our new media query hook
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  
  // Determine if this is a small screen (either mobile or tablet)
  const isSmallScreen = isMobile || isTablet;
  
  // Optimize data for small screens
  const optimizedData = useMemo(() => {
    if (isMobile && data.length > 8) {
      // For mobile screens with lots of data points, reduce by skipping elements
      return data.filter((_, index) => index % 2 === 0);
    }
    if (isTablet && data.length > 12) {
      // For tablet screens, use a less aggressive reduction
      return data.filter((_, index) => index % 1.5 === 0);
    }
    return data;
  }, [data, isMobile, isTablet]);

  // Calculate margins based on screen size
  const chartMargins = useMemo(() => {
    if (isMobile) {
      return { top: 8, right: 8, left: 5, bottom: 16 };
    } else if (isTablet) {
      return { top: 15, right: 15, left: 10, bottom: 25 };
    } else {
      return { top: 20, right: 30, left: 20, bottom: 40 };
    }
  }, [isMobile, isTablet]);

  // RTL support using CSS instead of direct prop
  const rtlStyles: React.CSSProperties = {
    direction: 'rtl',
    textAlign: 'right'
  };

  // Dynamic title font size
  const titleClass = isMobile ? "text-xs font-semibold mb-1" : 
                    isTablet ? "text-sm font-semibold mb-2" :
                    "text-lg font-semibold mb-4";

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
          
          {/* Chart Axes */}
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
          
          {/* Legend and Tooltip */}
          <ChartLegendTooltip 
            isSmallScreen={isSmallScreen}
            formatter={formatter}
          />
          
          {/* Chart Lines */}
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
