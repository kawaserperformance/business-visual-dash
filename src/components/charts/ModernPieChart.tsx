
import React, { useMemo, memo } from "react";
import { 
  PieChart, Pie, Cell, Tooltip, Legend, 
  ResponsiveContainer, Label
} from "recharts";
import { chartColors, CustomTooltip, useChartTheme } from "./ChartThemeProvider";
import { ActiveShapeRenderer } from "./pie/ActiveShapeRenderer";
import { PieChartLabel } from "./pie/PieChartLabel";
import { getValidChartData } from "./pie/PieChartUtils";
import { formatCurrency } from "@/utils/formatting/formatters";
import { useResponsive } from "@/hooks/use-responsive";

type ChartDataItem = {
  name: string;
  value: number;
  color?: string;
  [key: string]: any;
};

type ModernPieChartProps = {
  data: ChartDataItem[];
  className?: string;
  formatter?: (value: number, name?: string) => string;
  tooltipFormatter?: (value: number) => string;
  title?: string;
  type?: "pie" | "donut";
  colorScheme?: keyof typeof chartColors;
  showPercentage?: boolean;
  showLegend?: boolean;
  activeIndex?: number;
  setActiveIndex?: (index: number) => void;
  nameKey?: string;
  dataKey?: string;
};

export const ModernPieChart = memo(function ModernPieChart({
  data,
  className,
  formatter = (value) => formatCurrency(value),
  tooltipFormatter,
  title,
  type = "donut",
  colorScheme = "primary",
  showPercentage = true,
  showLegend = true,
  activeIndex,
  setActiveIndex,
  nameKey = "name",
  dataKey = "value"
}: ModernPieChartProps) {
  const { colors, isDarkMode } = useChartTheme();
  const { isMobile, isTablet } = useResponsive();
  
  const colorPalette = colors[colorScheme] || colors.primary;
  const [localActiveIndex, setLocalActiveIndex] = React.useState<number | undefined>(undefined);
  const isSmallScreen = isMobile || isTablet;
  
  // التأكد من وجود بيانات صالحة لتجنب الأخطاء
  const validData = useMemo(() => getValidChartData(data, dataKey), [data, dataKey]);
  
  const effectiveActiveIndex = activeIndex !== undefined ? activeIndex : localActiveIndex;
  const handleSetActiveIndex = setActiveIndex || setLocalActiveIndex;

  const totalValue = useMemo(() => validData.reduce((sum, item) => sum + item[dataKey], 0), [validData, dataKey]);

  const onPieEnter = (_: any, index: number) => {
    handleSetActiveIndex(index);
  };

  // تعديل نصف القطر الداخلي والخارجي بناءً على حجم الحاوية
  const { innerRadius, outerRadius } = useMemo(() => {
    if (type === "pie") {
      if (isMobile) return { innerRadius: 0, outerRadius: "60%" };
      if (isTablet) return { innerRadius: 0, outerRadius: "70%" };
      return { innerRadius: 0, outerRadius: "80%" };
    } else {
      if (isMobile) return { innerRadius: "40%", outerRadius: "70%" };
      if (isTablet) return { innerRadius: "45%", outerRadius: "75%" };
      return { innerRadius: "50%", outerRadius: "80%" };
    }
  }, [type, isMobile, isTablet]);

  // إذا لم تكن لدينا بيانات صالحة، قم بعرض مخطط فارغ مع رسالة
  if (!validData.length) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${className}`} dir="rtl">
        <p className="text-muted-foreground text-sm">لا توجد بيانات لعرضها</p>
      </div>
    );
  }

  // حجم خط العنوان وفقًا لحجم الشاشة
  const getTitleSize = () => {
    if (isMobile) return "text-xs font-medium mb-1";
    if (isTablet) return "text-sm font-semibold mb-2";
    return "text-base lg:text-lg font-semibold mb-3";
  };

  // Format tooltip if formatter is provided
  const formatTooltip = tooltipFormatter || formatter;

  // أنشاء خلايا الرسم البياني مع التذكير للأداء
  const chartCells = useMemo(() => (
    validData.map((entry, index) => {
      // الحصول على اللون بناءً على colorScheme أو entry.color
      let fillColor;
      if (Array.isArray(colorPalette)) {
        fillColor = entry.color || colorPalette[index % colorPalette.length];
      } else {
        // إذا كان كائنًا بمصفوفات ألوان، استخدم مخطط الألوان الأول
        fillColor = entry.color || colors.primary[index % colors.primary.length];
      }
      
      return (
        <Cell
          key={`cell-${index}`}
          fill={fillColor}
          className="transition-all duration-300"
        />
      );
    })
  ), [validData, colorPalette, colors.primary]);

  // تحسين هوامش الرسم البياني استنادًا إلى حجم الشاشة
  const chartMargins = useMemo(() => {
    if (isMobile) {
      return { top: 5, right: 5, left: 5, bottom: 20 };
    } else if (isTablet) {
      return { top: 10, right: 10, left: 10, bottom: 25 };
    } else {
      return { top: 20, right: 30, left: 20, bottom: 30 };
    }
  }, [isMobile, isTablet]);

  return (
    <div className={`w-full h-full ${className}`} dir="rtl">
      {title && <h3 className={`${getTitleSize()} text-right`}>{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={chartMargins}>
          <defs>
            {Object.entries(colors.gradients).map(([key, value]) => (
              <linearGradient key={key} id={key} x1="0" y1="0" x2="0" y2="1">
                {value.map((color, i) => (
                  <stop 
                    key={`${key}-${i}`} 
                    offset={`${i * 100 / (value.length - 1)}%`} 
                    stopColor={color} 
                  />
                ))}
              </linearGradient>
            ))}
          </defs>
          
          <Pie
            activeIndex={effectiveActiveIndex}
            activeShape={(props) => (
              <ActiveShapeRenderer 
                {...props} 
                showPercentage={showPercentage} 
                isDarkMode={isDarkMode}
                isSmallScreen={isSmallScreen}
              />
            )}
            data={validData}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            nameKey={nameKey}
            dataKey={dataKey}
            onMouseEnter={onPieEnter}
            labelLine={false}
            label={(props) => type === "pie" ? <PieChartLabel {...props} isSmallScreen={isSmallScreen} /> : undefined}
            strokeWidth={1}
            stroke={isDarkMode ? "#1f2937" : "#fff"}
            className="drop-shadow-sm"
          >
            {chartCells}
            {type === "donut" && showPercentage && !effectiveActiveIndex && totalValue > 0 && (
              <Label
                position="center"
                value={formatter(totalValue)}
                offset={0}
                style={{ 
                  fontSize: isMobile ? '9px' : isTablet ? '12px' : '14px',
                  fontWeight: 'bold',
                  fill: isDarkMode ? '#ffffff' : '#333333',
                }}
              />
            )}
          </Pie>
          
          <Tooltip 
            content={
              <CustomTooltip 
                formatter={(value: any, name?: string) => formatTooltip(value, name)} 
                labelFormatter={(name) => `${name}`} 
              />
            } 
            wrapperStyle={{ direction: 'rtl' }}
          />
          
          {showLegend && validData.length > 0 && (
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ 
                paddingTop: isMobile ? 3 : isTablet ? 5 : 10, 
                fontSize: isMobile ? 8 : isTablet ? 9 : 11,
                direction: 'rtl' // دعم RTL للغة العربية
              }}
              iconType="circle"
              iconSize={isMobile ? 5 : isTablet ? 6 : 8}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
});

export default ModernPieChart;
