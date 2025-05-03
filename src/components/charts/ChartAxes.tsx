
import React from "react";
import { XAxis, YAxis, CartesianGrid, ReferenceLine, Label } from "recharts";

interface ChartAxesProps {
  xAxisDataKey: string;
  xAxisLabel?: string;
  yAxisLabel?: string;
  isDarkMode: boolean;
  isSmallScreen: boolean;
  referenceLine?: number;
  referenceLabel?: string;
  secondReferenceLine?: number;
  secondReferenceLabel?: string;
}

const ChartAxes: React.FC<ChartAxesProps> = ({
  xAxisDataKey,
  xAxisLabel,
  yAxisLabel,
  isDarkMode,
  isSmallScreen,
  referenceLine,
  referenceLabel,
  secondReferenceLine,
  secondReferenceLabel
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
          offset: 15, 
          fill: isDarkMode ? "#d1d5db" : "#4b5563",
          fontSize: 12
        } : undefined}
        textAnchor="end"
        angle={isSmallScreen ? -45 : 0}
        tickMargin={isSmallScreen ? 10 : 5}
        height={isSmallScreen ? 60 : 30}
      />
      <YAxis 
        tick={{ 
          fill: isDarkMode ? "#d1d5db" : "#4b5563", 
          fontSize: isSmallScreen ? 8 : 11 
        }}
        axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
        tickLine={false}
        width={isSmallScreen ? 35 : 60}
        label={yAxisLabel && !isSmallScreen ? { 
          value: yAxisLabel, 
          angle: -90, 
          position: "left", 
          offset: 0,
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
      
      {secondReferenceLine !== undefined && (
        <ReferenceLine
          y={secondReferenceLine}
          stroke="#3b82f6"
          strokeWidth={2}
          strokeDasharray="3 3"
          label={
            secondReferenceLabel && !isSmallScreen ? {
              value: secondReferenceLabel,
              position: "top",
              fill: "#3b82f6",
              fontSize: 11,
            } : undefined
          }
        />
      )}
    </>
  );
};

export default ChartAxes;
