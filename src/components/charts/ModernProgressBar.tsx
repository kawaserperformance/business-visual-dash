
import React from "react";
import { Progress } from "@/components/ui/progress";

interface ModernProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  title?: string; // Added title prop as an alias to label for backward compatibility
  description?: string;
  colorScheme?: "primary" | "secondary" | "accent" | "success" | "warning" | "danger";
  formatter?: (value: number) => string;
  size?: "sm" | "md" | "lg";
  thresholds?: { value: number; color: string }[];
}

export const ModernProgressBar: React.FC<ModernProgressBarProps> = ({
  value,
  max = 100,
  label,
  title, // Add title
  description,
  colorScheme = "primary",
  formatter = (value) => `${value.toFixed(1)}%`,
  size = "md",
  thresholds,
}) => {
  // Use title as label if label is not provided
  const displayLabel = label || title;
  
  // Calculate percentage if value is not already a percentage
  const percentage = max === 100 ? value : (value / max) * 100;
  
  // Determine color based on colorScheme or thresholds
  const getProgressColor = () => {
    // If thresholds are provided, determine color based on value
    if (thresholds && thresholds.length > 0) {
      const activeThreshold = thresholds
        .slice()
        .sort((a, b) => b.value - a.value)
        .find(t => percentage >= t.value);
      
      if (activeThreshold) {
        return activeThreshold.color;
      }
    }
    
    // Fall back to colorScheme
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
        {displayLabel && (
          <span className={`${size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm"} text-muted-foreground`}>
            {displayLabel}
          </span>
        )}
        <span className={`${size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm"} font-medium`}>
          {formatter(value)}
        </span>
      </div>
      <Progress 
        value={percentage} 
        max={100}
        className={`${sizeClasses} ${progressColor.replace('bg-', 'bg-opacity-20 ')} rounded-full overflow-hidden`}
      />
      {description && (
        <div className="mt-1">
          <span className="text-xs text-muted-foreground">{description}</span>
        </div>
      )}
    </div>
  );
};

export default ModernProgressBar;
