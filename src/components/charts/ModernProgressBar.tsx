
import React from "react";
import { Progress } from "@/components/ui/progress";
import { useChartTheme } from "./ChartThemeProvider";

type ModernProgressBarProps = {
  title: string;
  value: number;
  target?: number;
  className?: string;
  colorScheme?: "primary" | "secondary" | "accent" | "success" | "warning" | "danger";
  showPercentage?: boolean;
  size?: "sm" | "md" | "lg";
  formatter?: (value: number) => string;
};

export const ModernProgressBar: React.FC<ModernProgressBarProps> = ({
  title,
  value,
  target = 100,
  className,
  colorScheme = "primary",
  showPercentage = true,
  size = "md",
  formatter = (value: number) => `${value.toFixed(0)}%`,
}) => {
  const { colors } = useChartTheme();
  const colorPalette = colors[colorScheme];
  
  const percentage = target ? (value / target) * 100 : 0;
  const displayValue = formatter(value);

  const heightClass = {
    sm: "h-2",
    md: "h-3",
    lg: "h-4",
  }[size];

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium">{title}</span>
        {showPercentage && (
          <span className="text-sm font-bold" style={{ color: colorPalette[0] }}>
            {displayValue}
          </span>
        )}
      </div>
      <div className="relative">
        <Progress 
          value={percentage}
          className={`w-full ${heightClass} bg-gray-200 dark:bg-gray-700`}
          indicatorClassName={`bg-gradient-to-r transition-all duration-300`}
          style={{
            backgroundImage: `linear-gradient(to right, ${colorPalette[0]}, ${colorPalette[1] || colorPalette[0]})`,
          }}
        />
      </div>
    </div>
  );
};

export default ModernProgressBar;
