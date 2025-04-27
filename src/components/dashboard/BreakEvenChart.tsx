
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from "recharts";
import { formatCurrency } from "@/utils/calculationUtils";

interface BreakEvenChartProps {
  data: any[];
  breakEvenPoint: number;
}

export function BreakEvenChart({ data, breakEvenPoint }: BreakEvenChartProps) {
  const formatYAxis = (value: number) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}K`;
    }
    return value.toString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded shadow-sm">
          <p className="text-gray-600">{`الوحدات: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p
              key={`item-${index}`}
              style={{ color: entry.color }}
              className="font-medium"
            >
              {`${entry.name}: ${formatCurrency(entry.value)}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>تحليل نقطة التعادل</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={data}
              margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="units"
                name="الوحدات"
                label={{
                  value: "الوحدات المنتجة",
                  position: "insideBottomRight",
                  offset: -10,
                }}
              />
              <YAxis
                tickFormatter={formatYAxis}
                label={{
                  value: "القيمة (ريال)",
                  angle: -90,
                  position: "insideLeft",
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <ReferenceLine
                x={Math.round(breakEvenPoint)}
                stroke="#ef4444"
                strokeDasharray="3 3"
                label={{
                  value: "نقطة التعادل",
                  position: "top",
                  fill: "#ef4444",
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="fixedCost"
                fill="#2563eb"
                stroke="#2563eb"
                fillOpacity={0.1}
                name="التكاليف الثابتة"
              />
              <Line
                type="monotone"
                dataKey="totalCost"
                stroke="#0d9488"
                strokeWidth={2}
                name="إجمالي التكاليف"
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#10b981"
                strokeWidth={2}
                name="الإيرادات"
              />
              <Bar
                dataKey="profit"
                barSize={20}
                fill="#7c3aed"
                name="الربح"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
