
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
import { useBusinessContext } from "@/contexts/BusinessContext";

interface CostTrendsChartProps {
  businessParams: BusinessParams;
  results: CalculationResults;
}

export function CostTrendsChart({ businessParams, results }: CostTrendsChartProps) {
  // Generate monthly trend data based on actual metrics from the business context
  // This uses a combination of real data and projections based on that data
  const generateTrendData = () => {
    const months = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"];
    
    // Start with base values from the actual user inputs
    const fixedCost = businessParams.monthlyFixedCost;
    const variableCostPerUnit = businessParams.unitDirectCost * (1 + businessParams.variableCostMargin);
    const marketingCost = results.totalMarketingCost;
    
    // Generate trend data with growth patterns based on actual values
    return months.map((month, index) => {
      // Expected growth in units over time (5% monthly increase)
      const monthlyUnits = businessParams.monthlyUnits * (1 + (index * 0.05));
      
      // Calculate variable cost based on projected units and actual unit cost
      const variableCost = variableCostPerUnit * monthlyUnits;
      
      // Add small fluctuations to represent real-world variations
      const randomFactor = 0.95 + (Math.random() * 0.1); // Random between 0.95 and 1.05
      
      // Calculate total cost for this month
      const monthFixedCost = fixedCost * (1 + (index * 0.01)); // Slight increase in fixed costs
      const monthMarketingCost = marketingCost * (1 + (index * 0.02)); // Marketing costs increase slightly faster
      const monthVariableCost = variableCost * randomFactor;
      const totalCost = monthFixedCost + monthVariableCost + monthMarketingCost;
      
      return {
        month,
        "التكاليف الثابتة": monthFixedCost,
        "التكاليف المتغيرة": monthVariableCost,
        "تكاليف التسويق": monthMarketingCost,
        "إجمالي التكاليف": totalCost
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
        <CardTitle>اتجاهات التكاليف (بناءً على بياناتك الفعلية)</CardTitle>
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
          * تم إنشاء هذا التوقع بناءً على البيانات الفعلية التي أدخلتها، مع تطبيق معدلات نمو تقريبية.
        </p>
      </CardContent>
    </Card>
  );
}
