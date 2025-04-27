
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  Cell,
} from "recharts";
import { formatCurrency } from "@/utils/calculationUtils";

interface ProfitabilityChartProps {
  revenue: number;
  costs: number;
  profit: number;
}

export function ProfitabilityChart({
  revenue,
  costs,
  profit,
}: ProfitabilityChartProps) {
  const data = [
    {
      name: "الإيرادات",
      value: revenue,
      color: "#8B5CF6",
    },
    {
      name: "التكاليف",
      value: costs,
      color: "#F97316",
    },
    {
      name: "الربح",
      value: profit,
      color: "#ffde59",
    },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card/80 backdrop-blur-sm p-4 border rounded-lg shadow-lg">
          <p className="text-muted-foreground font-medium mb-2">{label}</p>
          <p className="font-semibold" style={{ color: payload[0].payload.color }}>
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="dashboard-card">
      <CardHeader className="dashboard-card-header">
        <CardTitle className="dashboard-card-title">تحليل الربحية</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" className="opacity-20" />
              <XAxis dataKey="name" className="text-sm" />
              <YAxis className="text-sm" />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
              <ReferenceLine y={0} stroke="#666" strokeWidth={0.5} />
              <Bar dataKey="value" name="القيمة" radius={[8, 8, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.color}
                    className="opacity-80 hover:opacity-100 transition-opacity"
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
