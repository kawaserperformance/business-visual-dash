
import React from "react";
import { 
  PieChart, Pie, Cell, Tooltip, Legend, 
  ResponsiveContainer, Label, Sector 
} from "recharts";
import { chartColors, CustomTooltip, useChartTheme } from "./ChartThemeProvider";
import { formatCurrency } from "@/utils/formatting/formatters";

type ModernPieChartProps = {
  data: Array<{
    name: string;
    value: number;
    color?: string;
  }>;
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
  formatter = formatCurrency,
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
  
  // Make sure we have valid data to avoid errors
  const validData = React.useMemo(() => {
    return Array.isArray(data) && data.length > 0 ? 
      data.filter(item => item && typeof item.value === 'number' && !isNaN(item.value) && item.value > 0) : 
      [];
  }, [data]);
  
  const effectiveActiveIndex = activeIndex !== undefined ? activeIndex : localActiveIndex;
  const handleSetActiveIndex = setActiveIndex || setLocalActiveIndex;

  const totalValue = validData.reduce((sum, item) => sum + item.value, 0);

  // Check if we're on a small screen
  const isSmallScreen = React.useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 640;
  }, []);

  const renderCustomizedLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent, index
  }: any) => {
    if (!showPercentage) return null;
    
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

  const renderActiveShape = (props: any) => {
    const { 
      cx, cy, innerRadius, outerRadius, startAngle, endAngle,
      fill, payload, percent, value 
    } = props;
    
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

  const onPieEnter = (_: any, index: number) => {
    handleSetActiveIndex(index);
  };

  // Adjust inner and outer radius based on container size
  const getRadiusPercentage = () => {
    // For small screens, make the pie chart bigger relative to container
    return {
      innerRadius: type === "donut" ? (isSmallScreen ? "45%" : "50%") : 0,
      outerRadius: isSmallScreen ? "80%" : "75%"
    };
  };

  const { innerRadius, outerRadius } = getRadiusPercentage();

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
            activeShape={renderActiveShape}
            data={validData}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            dataKey="value"
            onMouseEnter={onPieEnter}
            labelLine={false}
            label={type === "pie" ? renderCustomizedLabel : undefined}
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
                formatter={formatter} 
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
