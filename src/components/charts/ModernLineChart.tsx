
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

  return (
    <div className={`w-full h-full ${className}`}>
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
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
            tick={{ fill: isDarkMode ? "#d1d5db" : "#4b5563" }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            padding={{ left: 10, right: 10 }}
            label={xAxisLabel ? { 
              value: xAxisLabel, 
              position: "bottom", 
              offset: 20,
              fill: isDarkMode ? "#d1d5db" : "#4b5563" 
            } : undefined}
          />
          <YAxis
            tick={{ fill: isDarkMode ? "#d1d5db" : "#4b5563" }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            label={yAxisLabel ? { 
              value: yAxisLabel, 
              angle: -90, 
              position: "left",
              fill: isDarkMode ? "#d1d5db" : "#4b5563" 
            } : undefined}
          />
          <Tooltip
            content={<CustomTooltip formatter={formatter} />}
          />
          <Legend
            verticalAlign="top"
            height={36}
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ paddingBottom: "10px" }}
          />
          {referenceLine !== undefined && (
            <ReferenceLine
              y={referenceLine}
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="5 5"
              label={
                referenceLabel ? {
                  value: referenceLabel,
                  position: "top",
                  fill: "#ef4444",
                  fontSize: 12,
                } : undefined
              }
            />
          )}
          {lines.map((line, index) => {
            const colorIndex = line.colorIndex !== undefined ? line.colorIndex : index;
            const colorKey = Object.keys(colors.gradients)[colorIndex % Object.keys(colors.gradients).length] as keyof typeof colors.gradients;
            const lineColor = line.color || colors.gradients[colorKey][0];
            
            // Fix the spread types errors by using proper types
            const dotConfig = line.dot === false ? false : 
              (typeof line.dot === 'object' ? 
                { r: 4, strokeWidth: 2, fill: "#fff", ...line.dot } : 
                { r: 4, strokeWidth: 2, fill: "#fff" });
                
            const activeDotConfig = line.activeDot === false ? false : 
              (typeof line.activeDot === 'object' ? 
                { r: 6, strokeWidth: 0, ...line.activeDot } : 
                { r: 6, strokeWidth: 0 });
            
            return line.isArea ? (
              <Area
                key={line.dataKey}
                type={line.type || "monotone"}
                dataKey={line.dataKey}
                name={line.name || line.dataKey}
                stroke={lineColor}
                fillOpacity={line.opacity || 0.3}
                fill={`url(#${colorKey}-gradient)`}
                strokeWidth={line.strokeWidth || 2}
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
                strokeWidth={line.strokeWidth || 2}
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
