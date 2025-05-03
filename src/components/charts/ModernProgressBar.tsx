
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
  const colorPalette = colors[colorScheme] || colors.primary;
  
  const percentage = target ? Math.min((value / target) * 100, 100) : 0;
  const displayValue = formatter(value);

  const heightClass = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-3.5",
  }[size] || "h-2.5";

  // Get gradient colors for the progress bar
  const startColor = Array.isArray(colorPalette) && colorPalette.length > 0 
    ? colorPalette[0] 
    : "#2563eb";
  const endColor = Array.isArray(colorPalette) && colorPalette.length > 1
    ? colorPalette[1] 
    : startColor;

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-1 md:mb-2">
        <span className="text-xs md:text-sm font-medium truncate max-w-[75%]">{title}</span>
        {showPercentage && (
          <span className="text-xs md:text-sm font-bold" style={{ color: startColor }}>
            {displayValue}
          </span>
        )}
      </div>
      <div className="relative">
        <Progress 
          value={percentage}
          className={`w-full ${heightClass} bg-gray-100 dark:bg-gray-700`}
          indicatorClassName="transition-all duration-500"
          style={{
            backgroundImage: `linear-gradient(to right, ${startColor}, ${endColor})`,
          }}
        />
      </div>
    </div>
  );
};

export default ModernProgressBar;
