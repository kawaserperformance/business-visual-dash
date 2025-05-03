
import React from "react";
import { XAxis, YAxis, CartesianGrid, ReferenceLine } from "recharts";
import { useMediaQuery } from "@/hooks/use-media-query";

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
  // Use more precise media queries for fine-tuning
  const isMobile = useMediaQuery('(max-width: 639px)');
  const isTablet = useMediaQuery('(min-width: 640px) and (max-width: 1023px)');
  
  // Calculate optimal sizes based on screen size
  const fontSize = isMobile ? 7 : isTablet ? 9 : 11;
  const axisColor = isDarkMode ? "#d1d5db" : "#4b5563";
  const axisLineColor = isDarkMode ? "#374151" : "#d1d5db";
  const labelSize = isMobile ? 9 : isTablet ? 10 : 12;
  const xAxisHeight = isMobile ? 40 : isTablet ? 45 : 30;
  const yAxisWidth = isMobile ? 25 : isTablet ? 35 : 50;
  const xAxisAngle = isMobile ? -45 : isTablet ? -30 : 0;
  const xAxisPadding = { left: isMobile ? 2 : 5, right: isMobile ? 2 : 5 };
  
  return (
    <>
      <CartesianGrid 
        strokeDasharray="3 3" 
        vertical={false} 
        className={`opacity-${isMobile ? '20' : '30'}`}
        stroke={isDarkMode ? "#6b7280" : "#d1d5db"} 
      />
      <XAxis
        dataKey={xAxisDataKey}
        tick={{ 
          fill: axisColor,
          fontSize: fontSize
        }}
        axisLine={{ stroke: axisLineColor }}
        tickLine={false}
        padding={xAxisPadding}
        label={(isMobile || isTablet) ? undefined : xAxisLabel ? { 
          value: xAxisLabel, 
          position: "bottom", 
          offset: 20,
          fill: axisColor,
          fontSize: labelSize
        } : undefined}
        angle={xAxisAngle}
        textAnchor={isMobile ? "end" : "middle"}
        height={xAxisHeight}
        tickFormatter={isMobile ? (value) => {
          // Truncate long text on mobile
          return typeof value === 'string' && value.length > 8 
            ? `${value.substring(0, 8)}...` 
            : value;
        } : undefined}
      />
      <YAxis
        tick={{ 
          fill: axisColor,
          fontSize: fontSize
        }}
        axisLine={{ stroke: axisLineColor }}
        tickLine={false}
        width={yAxisWidth}
        label={(isMobile || isTablet) ? undefined : yAxisLabel ? { 
          value: yAxisLabel, 
          angle: -90, 
          position: "left",
          fill: axisColor,
          fontSize: labelSize
        } : undefined}
        tickFormatter={isMobile ? (value) => {
          // Format large numbers on mobile
          return value >= 1000000 
            ? `${Math.round(value / 1000000)}M` 
            : value >= 1000 
              ? `${Math.round(value / 1000)}K` 
              : value;
        } : undefined}
      />
      {referenceLine !== undefined && (
        <ReferenceLine
          y={referenceLine}
          stroke="#ef4444"
          strokeWidth={isMobile ? 1 : 2}
          strokeDasharray="5 5"
          label={
            (isMobile || isTablet) ? undefined : referenceLabel ? {
              value: referenceLabel,
              position: "top",
              fill: "#ef4444",
              fontSize: labelSize - 1,
            } : undefined
          }
        />
      )}
    </>
  );
};

export default ChartAxes;
