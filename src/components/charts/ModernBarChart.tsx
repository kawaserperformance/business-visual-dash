
import React from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, Cell, ReferenceLine, Label 
} from "recharts";
import { chartColors, CustomTooltip, GradientPack, useChartTheme } from "./ChartThemeProvider";
import { formatCurrency } from "@/utils/calculationUtils";

type ModernBarChartProps = {
  data: any[];
  dataKey: string;
  barSize?: number;
  className?: string;
  formatter?: (value: number, name?: string) => string;
  xAxisDataKey?: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  title?: string;
  barShape?: "default" | "rounded";
  colorScheme?: "primary" | "secondary" | "accent" | "success" | "warning" | "danger";
  referenceLine?: number;
  referenceLabel?: string;
};

export const ModernBarChart: React.FC<ModernBarChartProps> = ({
  data,
  dataKey,
  barSize = 30,
  className,
  formatter = formatCurrency,
  xAxisDataKey = "name",
  xAxisLabel,
  yAxisLabel,
  title,
  barShape = "rounded",
  colorScheme = "primary", 
  referenceLine,
  referenceLabel,
}) => {
  const { colors, isDarkMode } = useChartTheme();
  const colorPalette = colors[colorScheme] || colors.primary;
  const gradientId = `${colorScheme}-gradient`;
  
  // Ensure we have valid gradient colors
  const gradientKey = colorScheme as keyof typeof colors.gradients;
  const gradientColors = colors.gradients[gradientKey] || colors.gradients.blue;

  // Fix the bar radius type issue
  const getBarRadius = () => {
    return barShape === "rounded" ? [5, 5, 0, 0] as [number, number, number, number] : 0;
  };

  // Adjust margin based on screen size using viewport calculation
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 768;
  const margin = isSmallScreen 
    ? { top: 10, right: 10, left: 0, bottom: 20 } 
    : { top: 20, right: 30, left: isDarkMode ? 0 : 20, bottom: 40 };

  return (
    <div className={`w-full h-full ${className}`}>
      {title && <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={margin}
          className="text-xs md:text-sm"
        >
          <defs>
            <GradientPack id={colorScheme} colors={gradientColors} />
          </defs>
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={false} 
            className="opacity-30" 
          />
          <XAxis 
            dataKey={xAxisDataKey} 
            tick={{ fill: isDarkMode ? "#d1d5db" : "#4b5563", fontSize: isSmallScreen ? 9 : 11 }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            padding={{ left: 5, right: 5 }}
            label={xAxisLabel && !isSmallScreen ? { 
              value: xAxisLabel, 
              position: "bottom", 
              offset: 15, 
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: 12
            } : undefined}
          />
          <YAxis 
            tick={{ fill: isDarkMode ? "#d1d5db" : "#4b5563", fontSize: isSmallScreen ? 9 : 11 }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            width={isSmallScreen ? 40 : 60}
            label={yAxisLabel && !isSmallScreen ? { 
              value: yAxisLabel, 
              angle: -90, 
              position: "left", 
              offset: 0,
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: 12
            } : undefined}
          />
          <Tooltip 
            content={<CustomTooltip formatter={formatter} />} 
          />
          <Legend 
            verticalAlign="top" 
            height={isSmallScreen ? 24 : 36}
            iconType="circle" 
            iconSize={isSmallScreen ? 6 : 8}
            wrapperStyle={{ paddingBottom: isSmallScreen ? "5px" : "10px", fontSize: isSmallScreen ? 10 : 12 }}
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
          <Bar 
            dataKey={dataKey} 
            fill={`url(#${gradientId})`}
            stroke={colorPalette[0]}
            strokeWidth={1}
            barSize={isSmallScreen ? barSize * 0.7 : barSize} 
            radius={getBarRadius()}
            className="hover:opacity-80 transition-opacity duration-300"
            animationDuration={1500}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ModernBarChart;
