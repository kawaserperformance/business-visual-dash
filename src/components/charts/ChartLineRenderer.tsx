
import React from "react";
import { Line, Area } from "recharts";
import { LineDataConfig, getResponsiveLineConfig } from "./LineConfigs";

interface ChartLineRendererProps {
  lines: LineDataConfig[];
  colors: any;
  isSmallScreen: boolean;
}

const ChartLineRenderer: React.FC<ChartLineRendererProps> = ({ 
  lines,
  colors,
  isSmallScreen
}) => {
  return (
    <>
      {lines.map((line, index) => {
        const {
          colorKey,
          lineColor,
          strokeWidth,
          dotConfig,
          activeDotConfig
        } = getResponsiveLineConfig(line, isSmallScreen, colors, index);
        
        // Convert Symbol to String to avoid TS error
        const gradientId = `url(#${String(colorKey)}-gradient)`;
        
        return line.isArea ? (
          <Area
            key={line.dataKey}
            type={line.type || "monotone"}
            dataKey={line.dataKey}
            name={line.name || line.dataKey}
            stroke={lineColor}
            fillOpacity={line.opacity || 0.3}
            fill={gradientId}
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
    </>
  );
};

export default ChartLineRenderer;
