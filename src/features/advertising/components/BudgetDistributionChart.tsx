import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, Legend } from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { BudgetRow } from "../types";
import { getBudgetChartData, COLORS } from "../utils";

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
}

export const BudgetDistributionChart: React.FC<BudgetDistributionChartProps> = ({ 
  budgetRows = [],
  platforms,
  handlePlatformPercentageChange,
  handlePlatformSelection,
  totalPercentage,
  validationError
}) => {
  // If platforms are provided, render platform distribution UI
  if (platforms) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>توزيع الميزانية على المنصات</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Render platform distribution UI */}
          <div>
            {/* Platform UI would go here */}
            {validationError && (
              <div className="text-red-500 mt-2">{validationError}</div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
  
  // Otherwise render budget row distribution
  return (
    <Card>
      <CardHeader>
        <CardTitle>توزيع الميزانية</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <ChartContainer 
          config={{
            awareness: { color: '#0088FE', label: 'الوعي بالعلامة التجارية' },
            engagement: { color: '#00C49F', label: 'تفاعل' },
            messages: { color: '#FFBB28', label: 'رسائل' },
            leads: { color: '#FF8042', label: 'Leads' }
          }}
          className="h-80"
        >
          <PieChart>
            <Pie
              data={getBudgetChartData(budgetRows)}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {getBudgetChartData(budgetRows).map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend layout="vertical" verticalAlign="middle" align="right" />
            <ChartTooltip />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
