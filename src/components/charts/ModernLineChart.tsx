
import React from "react";
import { 
  ComposedChart, ResponsiveContainer 
} from "recharts";
import { useChartTheme, GradientPack } from "./ChartThemeProvider";
import ChartAxes from "./ChartAxes";
import ChartLineRenderer from "./ChartLineRenderer";
import ChartLegendTooltip from "./ChartLegendTooltip";
import { LineDataConfig, getDefaultProps } from "./LineConfigs";
import { formatCurrency } from "@/utils/calculationUtils";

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
};

// Import chartColors from ChartThemeProvider without creating circular dependency
import { chartColors } from "./ChartThemeProvider";

export const ModernLineChart: React.FC<ModernLineChartProps> = ({
  data,
  lines,
  className,
  formatter = formatCurrency,
  xAxisDataKey = "name",
  xAxisLabel,
  yAxisLabel,
  title,
  colorScheme = "primary",
  referenceLine,
  referenceLabel,
}) => {
  const { colors, isDarkMode } = useChartTheme();
  
  // Detect if we're on a small screen
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 768;
  
  // Optimize data for small screens
  const optimizedData = React.useMemo(() => {
    if (isSmallScreen && data.length > 8) {
      // For small screens with lots of data points, reduce by skipping elements
      return data.filter((_, index) => index % 2 === 0);
    }
    return data;
  }, [data, isSmallScreen]);

  // RTL support using CSS instead of direct prop
  const rtlStyles: React.CSSProperties = {
    direction: 'rtl',
    textAlign: 'right'
  };

  return (
    <div className={`w-full h-full ${className}`} style={rtlStyles}>
      {title && <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-4 text-right">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={optimizedData}
          margin={{ 
            top: isSmallScreen ? 10 : 20, 
            right: isSmallScreen ? 5 : 30, 
            left: isSmallScreen ? 0 : 20, 
            bottom: isSmallScreen ? 20 : 40 
          }}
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
