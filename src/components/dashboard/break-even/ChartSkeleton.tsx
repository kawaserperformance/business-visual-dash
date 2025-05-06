
import React from "react";
import { Loader } from "lucide-react";

interface ChartSkeletonProps {
  height?: string;
  title?: string;
  className?: string; // Added new prop for additional styling
}

export const ChartSkeleton = ({ 
  height = "300px", 
  title = "", 
  className = "" 
}: ChartSkeletonProps) => (
  <div className={`animate-pulse space-y-2 w-full ${className}`}>
    {title && (
      <div className="h-6 bg-muted/50 rounded-md w-1/3"></div>
    )}
    <div 
      className="w-full rounded-lg bg-muted/30 flex items-center justify-center border border-muted" 
      style={{ height }}
    >
      <div className="text-center">
        <Loader className="h-8 w-8 mx-auto mb-2 animate-spin text-muted-foreground/60" />
        <p className="text-sm text-muted-foreground">جاري تحميل البيانات...</p>
      </div>
    </div>
  </div>
);
