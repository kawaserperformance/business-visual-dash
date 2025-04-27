
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/utils/calculationUtils";

interface OverviewCardProps {
  title: string;
  value: number;
  description?: string;
  type?: "default" | "success" | "warning" | "danger";
  formatter?: (value: number) => string;
}

export function OverviewCard({
  title,
  value,
  description,
  type = "default",
  formatter = formatCurrency,
}: OverviewCardProps) {
  const getColorClass = () => {
    switch (type) {
      case "success":
        return "text-dashboard-blue";
      case "warning":
        return "text-dashboard-amber";
      case "danger":
        return "text-dashboard-red";
      default:
        return "text-dashboard-primary";
    }
  };

  return (
    <Card>
      <CardHeader className="py-4">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className={`text-2xl font-bold ${getColorClass()}`}>
          {formatter(value)}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
