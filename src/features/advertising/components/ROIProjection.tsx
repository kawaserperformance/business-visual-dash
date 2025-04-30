
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, CartesianGrid, XAxis, YAxis, Line, Legend } from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { getProjectionData } from "../utils";

export const ROIProjection: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>تقدير العائد على الاستثمار</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer 
          config={{
            sales: { color: '#8B5CF6', label: 'المبيعات المتوقعة' },
            budget: { color: '#00C49F', label: 'الميزانية' }
          }}
          className="h-80"
        >
          <LineChart data={getProjectionData()}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="budget" tickFormatter={(value: number) => `${(value/1000)}k`} />
            <YAxis tickFormatter={(value: number) => `${(value/1000000).toFixed(1)}M`} />
            <ChartTooltip formatter={(value: number) => value.toFixed(2)} />
            <Legend />
            <Line type="monotone" dataKey="sales" stroke="#8B5CF6" name="المبيعات المتوقعة" />
            <Line type="monotone" dataKey="budget" stroke="#00C49F" name="الميزانية" />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
