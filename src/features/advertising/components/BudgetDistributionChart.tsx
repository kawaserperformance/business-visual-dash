
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { BudgetRow } from "../types";
import { getBudgetChartData } from "../utils";
import { formatCurrency } from "@/utils/formatting/formatters";

interface BudgetDistributionChartProps {
  budgetRows?: BudgetRow[];
  platforms?: {
    id: string;
    name: string;
    percentage: number;
    isSelected: boolean;
    funnelStages: {
      tofu: { percentage: number };
      mofu: { percentage: number };
      bofu: { percentage: number };
    };
  }[];
  handlePlatformPercentageChange?: (platformId: string, value: number) => void;
  handlePlatformSelection?: (platformId: string) => void;
  totalPercentage?: number;
  validationError?: string | null;
  totalBudget?: number;
}

export const BudgetDistributionChart: React.FC<BudgetDistributionChartProps> = ({ 
  budgetRows = [],
  platforms,
  handlePlatformPercentageChange,
  handlePlatformSelection,
  totalPercentage,
  validationError,
  totalBudget = 0
}) => {
  // If platforms are provided, render platform distribution data
  const platformData = platforms?.filter(p => p.isSelected).map(p => ({
    name: p.name,
    value: (p.percentage / 100) * totalBudget,
  }));
  
  // Budget row distribution data
  const budgetData = getBudgetChartData(budgetRows);
  
  // Figure out which dataset to use
  const chartData = platformData || budgetData;
  
  const formatter = (value: number) => formatCurrency(value);

  return (
    <Card>
      <CardHeader>
        <CardTitle>توزيع الميزانية</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <ChartThemeProvider>
          <div className="h-[240px] sm:h-[280px] md:h-80 w-full" dir="rtl">
            <ModernPieChart
              data={chartData}
              colorScheme="primary"
              formatter={formatter}
              showLegend={true}
            />
          </div>
        </ChartThemeProvider>
      </CardContent>
    </Card>
  );
};
