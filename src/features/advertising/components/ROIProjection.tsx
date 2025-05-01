
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getProjectionData } from "../utils";

interface ROIProjectionProps {
  totalBudget: number;
}

export const ROIProjection: React.FC<ROIProjectionProps> = ({ totalBudget }) => {
  const data = getProjectionData();
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">توقعات العائد على الاستثمار</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="budget"
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                label={{ value: "الميزانية", position: "insideBottomRight", offset: -10 }}
              />
              <YAxis
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                label={{ value: "المبيعات", angle: -90, position: "insideLeft" }}
              />
              <Tooltip
                formatter={(value: number) => [`${value.toFixed(2)}`, "القيمة المتوقعة"]}
                labelFormatter={(label) => `الميزانية: ${label}`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#8B5CF6"
                activeDot={{ r: 8 }}
                name="المبيعات المتوقعة"
              />
              {/* Highlight current budget point */}
              <Line
                type="monotone"
                dataKey={(entry) => (entry.budget === totalBudget ? entry.sales : null)}
                stroke="#FF0000"
                strokeWidth={3}
                dot={{ r: 6 }}
                activeDot={{ r: 8 }}
                name="الميزانية الحالية"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-sm text-muted-foreground">
          <p>ملاحظة: هذه التوقعات تقديرية وتعتمد على أداء حملات مشابهة</p>
        </div>
      </CardContent>
    </Card>
  );
};
