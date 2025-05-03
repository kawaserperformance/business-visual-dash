
/**
 * Types and configuration helpers for chart lines
 */

import { chartCurrencyFormatter } from "@/utils/formatting/formatters";

export type LineDataConfig = {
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

/**
 * Adjusts line configuration based on screen size
 */
export const getResponsiveLineConfig = (
  line: LineDataConfig, 
  isSmallScreen: boolean, 
  colors: any, 
  index: number
) => {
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
  
  return {
    colorKey,
    lineColor,
    strokeWidth,
    dotConfig,
    activeDotConfig
  };
};

export const getDefaultProps = () => ({
  formatter: chartCurrencyFormatter,
  xAxisDataKey: "name",
  colorScheme: "primary" as const,
});
