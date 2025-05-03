
import React from "react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface ModernProgressProps {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  className?: string;
  variant?: "default" | "success" | "warning" | "danger";
  size?: "xs" | "sm" | "md" | "lg";
  animated?: boolean;
}

export function ModernProgress({
  value,
  max = 100,
  label,
  showPercentage = true,
  className,
  variant = "default",
  size = "md",
  animated = false,
}: ModernProgressProps) {
  // Calculate percentage
  const percentage = Math.round((value / max) * 100);
  
  // Determine height based on size
  const getHeight = () => {
    switch (size) {
      case "xs": return "h-1";
      case "sm": return "h-1.5";
      case "lg": return "h-4";
      default: return "h-2.5";
    }
  };
  
  // Determine variant color
  const getVariantClass = () => {
    switch (variant) {
      case "success": return "bg-green-600";
      case "warning": return "bg-yellow-500";
      case "danger": return "bg-red-600";
      default: return "bg-primary";
    }
  };

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-1 text-sm">
          <span className="text-muted-foreground">{label}</span>
          {showPercentage && (
            <span className="font-medium">{percentage}%</span>
          )}
        </div>
      )}
      <Progress 
        value={percentage}
        className={cn(
          getHeight(),
          className
        )}
        indicatorClassName={cn(
          getVariantClass(),
          animated && "animate-pulse"
        )}
      />
    </div>
  );
}

export default ModernProgress;
