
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
  ResponsiveContainer 
} from "recharts";
import { BusinessParams, CalculationResults, formatCurrency } from "@/utils/calculationUtils";

interface CostTrendsChartProps {
  businessParams: BusinessParams;
  results: CalculationResults;
}

export function CostTrendsChart({ businessParams, results }: CostTrendsChartProps) {
  // Generate monthly trend data based on current metrics
  // This is a simulation - in a real app, this would use historical data
  const generateTrendData = () => {
    const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"];
    
    // Start with base values
    const fixedCost = businessParams.monthlyFixedCost;
    const variableCostPerUnit = businessParams.unitDirectCost * (1 + businessParams.variableCostMargin);
    const marketingCost = results.totalMarketingCost;
    
    // Generate simulated trend data with slight variations
    return months.map((month, index) => {
      // Add some random variation to make the chart more realistic
      const monthlyUnits = businessParams.monthlyUnits * (1 + (index * 0.05));
      const variableCost = variableCostPerUnit * monthlyUnits;
      
      // Add small fluctuations in costs
      const randomFactor = 0.95 + (Math.random() * 0.1); // Random between 0.95 and 1.05
      
      return {
        month,
        "التكاليف الثابتة": fixedCost * (1 + (index * 0.01)), // Slight increase over time
        "التكاليف المتغيرة": variableCost * randomFactor,
        "تكاليف التسويق": marketingCost * (1 + (index * 0.02)), // Marketing costs increase slightly faster
        "إجمالي التكاليف": (fixedCost * (1 + (index * 0.01))) + (variableCost * randomFactor) + (marketingCost * (1 + (index * 0.02)))
      };
    });
  };

  const data = generateTrendData();
  
  // Custom tooltip formatter
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded shadow-sm">
          <p className="font-bold text-gray-800">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={`item-${index}`} style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)} ريال
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>اتجاهات التكاليف (تقديرية)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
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
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="التكاليف الثابتة" 
                stroke="#2563eb" 
                activeDot={{ r: 8 }} 
              />
              <Line 
                type="monotone" 
                dataKey="التكاليف المتغيرة" 
                stroke="#0d9488" 
              />
              <Line 
                type="monotone" 
                dataKey="تكاليف التسويق" 
                stroke="#7c3aed" 
              />
              <Line 
                type="monotone" 
                dataKey="إجمالي التكاليف" 
                stroke="#f59e0b" 
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-sm text-muted-foreground text-center mt-3">
          * بيانات تقديرية بناءً على الاتجاهات المتوقعة للتكاليف، استناداً إلى البيانات الحالية.
        </p>
      </CardContent>
    </Card>
  );
}
