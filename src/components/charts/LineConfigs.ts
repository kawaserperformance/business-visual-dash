
export type LineType = "monotone" | "linear" | "step" | "stepBefore" | "stepAfter";

export interface LineDataConfig {
  dataKey: string;
  name?: string;
  color?: string;
  colorKey?: string;
  strokeWidth?: number;
  type?: LineType;
  isArea?: boolean;
  opacity?: number;
  fill?: string;
  strokeDasharray?: string;
  dot?: boolean | object;
  activeDot?: boolean | object;
}

export interface LineConfigOptions {
  isSmallScreen: boolean;
  index: number;
  colors: any;
}

/**
 * يعيد تكوينًا محسنًا لخط الرسم البياني بناءً على حجم الشاشة
 */
export function getResponsiveLineConfig(line: LineDataConfig, isSmallScreen: boolean, colors: any, index: number) {
  const defaultColors = [
    colors.primary[0],
    colors.secondary[0],
    colors.accent[0],
    colors.success[0],
    colors.warning[0],
  ];

  // تحديد اللون إما من التكوين أو من الألوان الافتراضية
  const lineColor = line.color || defaultColors[index % defaultColors.length];
  
  // تحديد سمك الخط بناءً على حجم الشاشة
  const strokeWidth = line.strokeWidth 
    ? isSmallScreen ? Math.max(1, line.strokeWidth - 0.5) : line.strokeWidth
    : isSmallScreen ? 1.5 : 2;
  
  // تكوين النقاط على الخط
  const dotConfig = isSmallScreen
    ? false
    : line.dot !== undefined
      ? line.dot
      : { r: 3, strokeWidth: 1, fill: "#fff", stroke: lineColor };
  
  // تكوين النقاط النشطة (عند التحويم)
  const activeDotConfig = isSmallScreen
    ? { r: 4, strokeWidth: 1, fill: "#fff", stroke: lineColor }
    : line.activeDot !== undefined
      ? line.activeDot
      : { r: 5, strokeWidth: 1, fill: "#fff", stroke: lineColor };
  
  return {
    colorKey: line.colorKey || `line-${index}`,
    lineColor,
    strokeWidth,
    dotConfig,
    activeDotConfig
  };
}
