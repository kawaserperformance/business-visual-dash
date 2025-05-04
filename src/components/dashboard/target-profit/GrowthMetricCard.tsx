
import React from "react";

interface GrowthMetricCardProps {
  title: string;
  value: string;
  subtitle: string;
}

export function GrowthMetricCard({ title, value, subtitle }: GrowthMetricCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
      <p className="text-sm text-muted-foreground">{title}</p>
      <p className="text-lg font-bold">{value}</p>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}
