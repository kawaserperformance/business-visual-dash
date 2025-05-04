
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

interface GrowthMetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  loading?: boolean;
  className?: string;
}

export function GrowthMetricCard({ 
  title, 
  value, 
  subtitle, 
  loading = false,
  className = ""
}: GrowthMetricCardProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 p-3 rounded-lg border shadow-sm ${className}`}>
      {loading ? (
        <>
          <Skeleton className="h-4 w-3/4 mb-2" />
          <Skeleton className="h-6 w-1/2 mb-2" />
          <Skeleton className="h-4 w-4/5" />
        </>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-lg font-bold mb-1">{value}</p>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </>
      )}
    </div>
  );
}
