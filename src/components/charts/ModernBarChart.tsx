
import React from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, Cell, ReferenceLine, Label 
} from "recharts";
import { chartColors, CustomTooltip, GradientPack, useChartTheme } from "./ChartThemeProvider";
import { chartCurrencyFormatter } from "@/utils/formatting/formatters";
import { useResponsive } from "@/hooks/use-responsive";

type BarConfig = {
  dataKey: string;
  name?: string;
  colorKey?: string;
  stackId?: string;
};

type ModernBarChartProps = {
  data: any[];
  dataKey?: string;
  bars?: BarConfig[];
  barSize?: number;
  className?: string;
  formatter?: (value: number, name?: string) => string;
  tooltipFormatter?: (value: number) => string;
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
  bars,
  barSize = 30,
  className,
  formatter = chartCurrencyFormatter,
  tooltipFormatter,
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
  const { isMobile, isTablet } = useResponsive();
  
  const colorPalette = colors[colorScheme] || colors.primary;
  
  // إصلاح مشكلة نوع قطر الشريط
  const getBarRadius = () => {
    return barShape === "rounded" ? [5, 5, 0, 0] as [number, number, number, number] : 0;
  };
  
  // تعديل الهوامش بناءً على حجم الشاشة
  const margin = isMobile 
    ? { top: 5, right: 5, left: 0, bottom: 20 } 
    : isTablet
    ? { top: 10, right: 10, left: isDarkMode ? 0 : 10, bottom: 25 }
    : { top: 20, right: 30, left: isDarkMode ? 0 : 20, bottom: 40 };

  // تقليل نقاط البيانات للشاشات الصغيرة
  const optimizedData = React.useMemo(() => {
    if (isMobile && data.length > 6) {
      // الاحتفاظ بنقطة بيانات واحدة من كل اثنتين للشاشات الصغيرة ذات البيانات الكثيرة
      return data.filter((_, index) => index % 2 === 0);
    }
    if (isTablet && data.length > 10) {
      // استخدام تقليل أقل حدة
      return data.filter((_, index) => index % 2 === 0);
    }
    return data;
  }, [data, isMobile, isTablet]);

  // دعم RTL باستخدام CSS بدلاً من الخصائص المباشرة
  const rtlStyles: React.CSSProperties = {
    direction: 'rtl',
    textAlign: 'right'
  };

  // تحديد حجم الخط المناسب حسب الشاشة
  const getFontSize = () => {
    if (isMobile) return 8;
    if (isTablet) return 10;
    return 12;
  };

  // تحديد حجم الشريط المناسب حسب الشاشة
  const getResponsiveBarSize = () => {
    if (isMobile) return barSize * 0.5;
    if (isTablet) return barSize * 0.7;
    return barSize;
  };

  // تحديد زاوية نص المحور س على الشاشات الصغيرة
  const getXAxisAngle = () => {
    if (isMobile) return -45;
    if (isTablet && data.length > 6) return -30;
    return 0;
  };

  // Format tooltip if formatter is provided
  const formatTooltip = tooltipFormatter || formatter;

  return (
    <div className={`w-full h-full ${className}`} style={rtlStyles}>
      {title && (
        <h3 className={`text-sm md:text-base lg:text-lg font-semibold mb-2 md:mb-4 text-right`}>
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={optimizedData}
          margin={margin}
          className="text-xs md:text-sm"
        >
          <defs>
            {Object.values(colors.gradients).map((colors, index) => (
              <GradientPack 
                key={`gradient-${index}`} 
                id={`bar-${index}`} 
                colors={colors} 
              />
            ))}
          </defs>
          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={false} 
            className="opacity-30" 
          />
          <XAxis 
            dataKey={xAxisDataKey} 
            tick={{ fill: isDarkMode ? "#d1d5db" : "#4b5563", fontSize: getFontSize() }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            padding={{ left: 5, right: 5 }}
            label={xAxisLabel && !isMobile ? { 
              value: xAxisLabel, 
              position: "bottom", 
              offset: 15, 
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: getFontSize()
            } : undefined}
            textAnchor="end"
            angle={getXAxisAngle()}
            tickMargin={isMobile ? 10 : 5}
            height={isMobile ? 60 : 30}
          />
          <YAxis 
            tick={{ fill: isDarkMode ? "#d1d5db" : "#4b5563", fontSize: getFontSize() }}
            axisLine={{ stroke: isDarkMode ? "#374151" : "#d1d5db" }}
            tickLine={false}
            width={isMobile ? 35 : isTablet ? 45 : 60}
            label={yAxisLabel && !isMobile ? { 
              value: yAxisLabel, 
              angle: -90, 
              position: "left", 
              offset: 0,
              fill: isDarkMode ? "#d1d5db" : "#4b5563",
              fontSize: getFontSize()
            } : undefined}
          />
          <Tooltip 
            content={<CustomTooltip formatter={formatTooltip} />} 
            wrapperStyle={{ direction: 'rtl' }} // RTL support for tooltip
          />
          <Legend 
            verticalAlign="top" 
            height={isMobile ? 24 : isTablet ? 30 : 36}
            iconType="circle" 
            iconSize={isMobile ? 6 : isTablet ? 7 : 8}
            wrapperStyle={{ 
              paddingBottom: isMobile ? "5px" : isTablet ? "8px" : "10px", 
              fontSize: getFontSize(),
              direction: 'rtl' // RTL support for legend
            }}
          />
          {referenceLine !== undefined && (
            <ReferenceLine
              y={referenceLine}
              stroke="#ef4444"
              strokeWidth={2}
              strokeDasharray="5 5"
              label={
                referenceLabel && !isMobile ? {
                  value: referenceLabel,
                  position: "top",
                  fill: "#ef4444",
                  fontSize: getFontSize(),
                } : undefined
              }
            />
          )}
          
          {/* Render bars based on configuration */}
          {bars ? (
            bars.map((bar, index) => (
              <Bar
                key={`bar-${index}-${bar.dataKey}`}
                dataKey={bar.dataKey}
                name={bar.name || bar.dataKey}
                stackId={bar.stackId}
                fill={`url(#bar-${bar.colorKey || index})`}
                stroke={colorPalette[index % colorPalette.length]}
                strokeWidth={1}
                barSize={getResponsiveBarSize()}
                radius={getBarRadius()}
                className="hover:opacity-80 transition-opacity duration-300"
                animationDuration={1500}
              />
            ))
          ) : dataKey ? (
            <Bar 
              dataKey={dataKey} 
              fill={`url(#bar-0)`}
              stroke={colorPalette[0]}
              strokeWidth={1}
              barSize={getResponsiveBarSize()} 
              radius={getBarRadius()}
              className="hover:opacity-80 transition-opacity duration-300"
              animationDuration={1500}
            />
          ) : null}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ModernBarChart;
