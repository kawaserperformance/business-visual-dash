
import React from "react";
import { Progress } from "@/components/ui/progress";

interface ModernProgressBarProps {
  title: string;
  value: number;
  max?: number;
  colorScheme?: "primary" | "secondary" | "accent" | "success" | "warning" | "danger";
  formatter?: (value: number) => string;
  size?: "sm" | "md" | "lg";
}

export const ModernProgressBar: React.FC<ModernProgressBarProps> = ({
  title,
  value,
  max = 100,
  colorScheme = "primary",
  formatter = (value) => `${value.toFixed(1)}%`,
  size = "md",
}) => {
  // Calculate percentage if value is not already a percentage
  const percentage = max === 100 ? value : (value / max) * 100;
  
  // Determine color based on colorScheme
  const getProgressColor = () => {
    switch (colorScheme) {
      case "primary":
        return "bg-blue-600";
      case "secondary":
        return "bg-teal-600";
      case "accent":
        return "bg-purple-600";
      case "success":
        return "bg-green-600";
      case "warning":
        return "bg-amber-500";
      case "danger":
        return "bg-red-600";
      default:
        return "bg-blue-600";
    }
  };

  // Determine size classes
  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "text-xs h-1.5";
      case "md":
        return "text-sm h-2.5";
      case "lg":
        return "text-base h-3";
      default:
        return "text-sm h-2.5";
    }
  };

  const progressColor = getProgressColor();
  const sizeClasses = getSizeClasses();

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className={`${size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm"} text-muted-foreground`}>
          {title}
        </span>
        <span className={`${size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm"} font-medium`}>
          {formatter(value)}
        </span>
      </div>
      <Progress 
        value={percentage} 
        max={100}
        className={`${sizeClasses} ${progressColor.replace('bg-', 'bg-opacity-20 ')} rounded-full overflow-hidden`}
      >
        <div 
          className={`h-full ${progressColor} rounded-full transition-all duration-300`} 
          style={{ width: `${percentage}%` }}
        />
      </Progress>
    </div>
  );
};

export default ModernProgressBar;
