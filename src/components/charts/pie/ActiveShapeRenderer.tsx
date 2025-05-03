
import React from "react";
import { Sector } from "recharts";

interface ActiveShapeRendererProps {
  cx: number;
  cy: number;
  innerRadius: number;
  outerRadius: number;
  startAngle: number;
  endAngle: number;
  fill: string;
  payload: any;
  percent: number;
  value: number;
  showPercentage: boolean;
  isDarkMode: boolean;
  isSmallScreen: boolean;
}

export const ActiveShapeRenderer: React.FC<ActiveShapeRendererProps> = ({
  cx,
  cy,
  innerRadius,
  outerRadius,
  startAngle,
  endAngle,
  fill,
  percent,
  showPercentage,
  isDarkMode,
  isSmallScreen,
}) => {
  // Adjust hover effect size based on screen size
  const extraRadius = isSmallScreen ? 3 : 6;
  
  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + extraRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        opacity={0.95}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + (isSmallScreen ? 2 : 3)}
        outerRadius={outerRadius + extraRadius}
        fill={fill}
      />
      {showPercentage && (
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={isSmallScreen ? 10 : 12}
          fontWeight="bold"
          fill={isDarkMode ? "#ffffff" : "#333333"}
          className="select-none"
        >
          {`${(percent * 100).toFixed(0)}%`}
        </text>
      )}
    </g>
  );
};
