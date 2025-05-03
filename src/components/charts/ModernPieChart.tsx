
import React from "react";
import { 
  PieChart, Pie, Cell, Tooltip, Legend, 
  ResponsiveContainer, Label, Sector 
} from "recharts";
import { chartColors, CustomTooltip, useChartTheme } from "./ChartThemeProvider";
import { formatCurrency } from "@/utils/calculationUtils";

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
  const colorPalette = colors[colorScheme];
  const [localActiveIndex, setLocalActiveIndex] = React.useState<number | undefined>(undefined);
  
  const effectiveActiveIndex = activeIndex !== undefined ? activeIndex : localActiveIndex;
  const handleSetActiveIndex = setActiveIndex || setLocalActiveIndex;

  const totalValue = data.reduce((sum, item) => sum + item.value, 0);

  const renderCustomizedLabel = ({
    cx, cy, midAngle, innerRadius, outerRadius, percent, index
  }: any) => {
    if (!showPercentage) return null;
    
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    // Only show percentage if it's significant (> 5%)
    if (percent < 0.05) return null;

    return (
      <text
        x={x}
        y={y}
        fill="#fff"
        fontSize={12}
        fontWeight="bold"
        textAnchor="middle"
        dominantBaseline="central"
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
    
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius + 10}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          opacity={0.9}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 6}
          outerRadius={outerRadius + 10}
          fill={fill}
        />
        {showPercentage && (
          <text
            x={cx}
            y={cy}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={14}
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
    return {
      innerRadius: type === "donut" ? "50%" : 0,
      outerRadius: "75%"
    };
  };

  const labelSize = showPercentage ? 14 : 0;
  const { innerRadius, outerRadius } = getRadiusPercentage();

  return (
    <div className={`w-full h-full ${className}`}>
      {title && <h3 className="text-lg font-semibold mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
          <Pie
            activeIndex={effectiveActiveIndex}
            activeShape={renderActiveShape}
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            dataKey="value"
            onMouseEnter={onPieEnter}
            labelLine={false}
            label={type === "pie" ? renderCustomizedLabel : undefined}
            strokeWidth={2}
            stroke={isDarkMode ? "#1f2937" : "#fff"}
          >
            {data.map((entry, index) => {
              // Get color based on colorScheme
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
                  fontSize: '16px',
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
          />
          {showLegend && data.length > 0 && (
            <Legend
              layout="horizontal"
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ paddingTop: 20 }}
              iconType="circle"
              iconSize={8}
              fontSize={12}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ModernPieChart;
