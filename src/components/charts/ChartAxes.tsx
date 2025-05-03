
import React from "react";
import { XAxis, YAxis, CartesianGrid, ReferenceLine } from "recharts";

interface ChartAxesProps {
  xAxisDataKey: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  isDarkMode: boolean;
  isSmallScreen: boolean;
  referenceLine?: number;
  referenceLabel?: string;
}

const ChartAxes: React.FC<ChartAxesProps> = ({
  xAxisDataKey,
  xAxisLabel,
  yAxisLabel,
  isDarkMode,
  isSmallScreen,
  referenceLine,
  referenceLabel
}) => {
  return (
    <>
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
    </>
  );
};

export default ChartAxes;
