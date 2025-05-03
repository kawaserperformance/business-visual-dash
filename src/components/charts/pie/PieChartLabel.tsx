
import React from "react";

interface PieChartLabelProps {
  cx: number;
  cy: number;
  midAngle: number;
  innerRadius: number;
  outerRadius: number;
  percent: number;
  index: number;
  isSmallScreen: boolean;
}

export const PieChartLabel: React.FC<PieChartLabelProps> = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  isSmallScreen,
}) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  // Only show percentage if it's significant (> 5%), or > 10% on small screens
  const threshold = isSmallScreen ? 0.1 : 0.05;
  if (percent < threshold) return null;

  // Adjust font size based on screen size
  const fontSize = isSmallScreen ? 9 : 12;

  return (
    <text
      x={x}
      y={y}
      fill="#fff"
      fontSize={fontSize}
      fontWeight="bold"
      textAnchor="middle"
      dominantBaseline="central"
      className="select-none"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};
