
import React from "react";

interface DashboardIntroProps {
  title: string;
  subtitle: string;
}

export function DashboardIntro({ title, subtitle }: DashboardIntroProps) {
  return (
    <div className="space-y-2">
      <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
      <p className="text-muted-foreground">
        {subtitle}
      </p>
    </div>
  );
}
