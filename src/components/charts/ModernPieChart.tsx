
import React from "react";
import { 
  PieChart, Pie, Cell, Tooltip, Legend, 
  ResponsiveContainer, Label
} from "recharts";
import { chartColors, CustomTooltip, useChartTheme } from "./ChartThemeProvider";
import { ActiveShapeRenderer } from "./pie/ActiveShapeRenderer";
import { PieChartLabel } from "./pie/PieChartLabel";
import { getRadiusPercentage, useScreenSize, getValidChartData } from "./pie/PieChartUtils";
import { formatCurrency } from "@/utils/formatting/formatters";

type ChartDataItem = {
  name: string;
  value: number;
  color?: string;
};

type ModernPieChartProps = {
  data: ChartDataItem[];
  className?: string;
  formatter?: (value: number, name?: string) => string;
  title?: string;
  type?: "pie" | "donut";
  colorScheme?: keyof typeof chartColors;
  showPercentage?: boolean;
  showLegend?: boolean;
  activeIndex?: number;
  setActiveIndex?: (index: number) => void;
};

export const ModernPieChart: React.FC<ModernPieChartProps> = ({
  data,
  className,
  formatter = (value) => formatCurrency(value),
  title,
  type = "donut",
  colorScheme = "primary",
  showPercentage = true,
  showLegend = true,
  activeIndex,
  setActiveIndex
}) => {
  const { colors, isDarkMode } = useChartTheme();
  const colorPalette = colors[colorScheme] || colors.primary;
  const [localActiveIndex, setLocalActiveIndex] = React.useState<number | undefined>(undefined);
  const isSmallScreen = useScreenSize();
  
  // Make sure we have valid data to avoid errors
  const validData = React.useMemo(() => getValidChartData(data), [data]);
  
  const effectiveActiveIndex = activeIndex !== undefined ? activeIndex : localActiveIndex;
  const handleSetActiveIndex = setActiveIndex || setLocalActiveIndex;

  const totalValue = validData.reduce((sum, item) => sum + item.value, 0);

  const onPieEnter = (_: any, index: number) => {
    handleSetActiveIndex(index);
  };

  // Adjust inner and outer radius based on container size
  const { innerRadius, outerRadius } = getRadiusPercentage(type, isSmallScreen);

  // If we don't have valid data, render an empty chart with a message
  if (!validData.length) {
    return (
      <div className={`w-full h-full flex items-center justify-center ${className}`} dir="rtl">
        <p className="text-muted-foreground text-sm">لا توجد بيانات لعرضها</p>
      </div>
    );
  }

  return (
    <div className={`w-full h-full ${className}`} dir="rtl">
      {title && <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-4 text-right">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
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
            dataKey="value"
            onMouseEnter={onPieEnter}
            labelLine={false}
            label={(props) => type === "pie" ? <PieChartLabel {...props} isSmallScreen={isSmallScreen} /> : undefined}
            strokeWidth={1}
            stroke={isDarkMode ? "#1f2937" : "#fff"}
            className="drop-shadow-sm"
          >
            {validData.map((entry, index) => {
              // Get color based on colorScheme or entry.color
              let fillColor;
              if (Array.isArray(colorPalette)) {
                fillColor = entry.color || colorPalette[index % colorPalette.length];
              } else {
                // If it's an object with color arrays, use the first color scheme
                fillColor = entry.color || colors.primary[index % colors.primary.length];
              }
              
              return (
                <Cell
                  key={`cell-${index}`}
                  fill={fillColor}
                  className="transition-all duration-300"
                />
              );
            })}
            {type === "donut" && showPercentage && !effectiveActiveIndex && totalValue > 0 && (
              <Label
                position="center"
                value={formatter(totalValue)}
                offset={0}
                style={{ 
                  fontSize: isSmallScreen ? '10px' : '14px',
                  fontWeight: 'bold',
                  fill: isDarkMode ? '#ffffff' : '#333333',
                }}
              />
            )}
          </Pie>
          <Tooltip 
            content={
              <CustomTooltip 
                formatter={(value: any, name?: string) => formatter(value, name)} 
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
                paddingTop: isSmallScreen ? 5 : 10, 
                fontSize: isSmallScreen ? 9 : 11,
                direction: 'rtl' // Support RTL for Arabic
              }}
              iconType="circle"
              iconSize={isSmallScreen ? 6 : 8}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ModernPieChart;
