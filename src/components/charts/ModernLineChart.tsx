
import React from "react";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, Area, 
  ComposedChart, ReferenceLine 
} from "recharts";
import { chartColors, CustomTooltip, GradientPack, useChartTheme } from "./ChartThemeProvider";
import { formatCurrency } from "@/utils/calculationUtils";

type LineDataConfig = {
  dataKey: string;
  color?: string;
  name?: string;
  type?: "monotone" | "linear" | "step" | "basis";
  strokeWidth?: number;
  dot?: boolean | { r?: number; strokeWidth?: number; fill?: string };
  activeDot?: boolean | { r?: number; strokeWidth?: number };
  isArea?: boolean;
  opacity?: number;
  colorIndex?: number;
};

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
  const colorPalette = colors[colorScheme];
  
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
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={false} 
            className="opacity-30" 
          />
          <XAxis
            dataKey={xAxisDataKey}
            tick={{ 
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: isSmallScreen ? 8 : 11
            }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            padding={{ left: 5, right: 5 }}
            label={xAxisLabel && !isSmallScreen ? { 
              value: xAxisLabel, 
              position: "bottom", 
              offset: 20,
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: 12
            } : undefined}
            angle={isSmallScreen ? -45 : 0}
            textAnchor={isSmallScreen ? "end" : "middle"}
            height={isSmallScreen ? 50 : 30}
          />
          <YAxis
            tick={{ 
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: isSmallScreen ? 8 : 11
            }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            width={isSmallScreen ? 30 : 50}
            label={yAxisLabel && !isSmallScreen ? { 
              value: yAxisLabel, 
              angle: -90, 
              position: "left",
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: 12
            } : undefined}
          />
          <Tooltip
            content={<CustomTooltip formatter={formatter} />}
            wrapperStyle={{ direction: 'rtl' }} // RTL support for tooltip
          />
          <Legend
            verticalAlign="top"
            height={isSmallScreen ? 24 : 36}
            iconType="circle"
            iconSize={isSmallScreen ? 6 : 8}
            wrapperStyle={{ 
              paddingBottom: isSmallScreen ? "5px" : "10px",
              fontSize: isSmallScreen ? 8 : 11,
              direction: 'rtl' // RTL support for legend
            }}
          />
          {referenceLine !== undefined && (
            <ReferenceLine
              y={referenceLine}
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="5 5"
              label={
                referenceLabel && !isSmallScreen ? {
                  value: referenceLabel,
                  position: "top",
                  fill: "#ef4444",
                  fontSize: 11,
                } : undefined
              }
            />
          )}
          {lines.map((line, index) => {
            const colorIndex = line.colorIndex !== undefined ? line.colorIndex : index;
            const colorKey = Object.keys(colors.gradients)[colorIndex % Object.keys(colors.gradients).length] as keyof typeof colors.gradients;
            const lineColor = line.color || colors.gradients[colorKey][0];
            
            // Scale down certain values for small screens
            const strokeWidth = isSmallScreen ? (line.strokeWidth || 2) * 0.75 : (line.strokeWidth || 2);
            const dotRadius = isSmallScreen ? 2 : 4;
            const activeDotRadius = isSmallScreen ? 4 : 6;
            
            // Fix the spread types errors by using proper types
            const dotConfig = line.dot === false ? false : 
              (typeof line.dot === 'object' ? 
                { r: dotRadius, strokeWidth: 2, fill: "#fff", ...line.dot } : 
                { r: dotRadius, strokeWidth: 2, fill: "#fff" });
                
            const activeDotConfig = line.activeDot === false ? false : 
              (typeof line.activeDot === 'object' ? 
                { r: activeDotRadius, strokeWidth: 0, ...line.activeDot } : 
                { r: activeDotRadius, strokeWidth: 0 });
            
            return line.isArea ? (
              <Area
                key={line.dataKey}
                type={line.type || "monotone"}
                dataKey={line.dataKey}
                name={line.name || line.dataKey}
                stroke={lineColor}
                fillOpacity={line.opacity || 0.3}
                fill={`url(#${colorKey}-gradient)`}
                strokeWidth={strokeWidth}
                dot={dotConfig}
                activeDot={activeDotConfig}
              />
            ) : (
              <Line
                key={line.dataKey}
                type={line.type || "monotone"}
                dataKey={line.dataKey}
                name={line.name || line.dataKey}
                stroke={lineColor}
                strokeWidth={strokeWidth}
                dot={dotConfig}
                activeDot={activeDotConfig}
              />
            );
          })}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ModernLineChart;
