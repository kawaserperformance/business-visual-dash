// ChartsView.tsx
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { BudgetRow } from "../types";

interface BudgetDistributionChartProps {
  budgetRows: BudgetRow[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 rounded-md shadow-md border border-gray-200">
        <p className="text-sm font-bold">{label}</p>
        <p className="text-sm font-medium">
          {`${payload[0].name}: ${typeof payload[0].value === 'number' ? payload[0].value.toFixed(2) : payload[0].value}`}
        </p>
      </div>
    );
  }

  return null;
};

export const BudgetDistributionChart: React.FC<BudgetDistributionChartProps> = ({
  budgetRows,
}) => {
  const data = budgetRows.map((row) => ({
    name: row.objective,
    الميزانية: row.budget,
    النتائج: row.results,
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <h3 className="text-lg font-semibold mb-4">توزيع الميزانية مقابل النتائج</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="الميزانية" fill="#8884d8" />
          <Bar dataKey="النتائج" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
