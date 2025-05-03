
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { formatCurrency } from "@/utils/calculationUtils";

interface ProfitabilityChartProps {
  revenue: number;
  costs: number;
  profit: number;
  isUsingStoredData?: boolean;
}

export function ProfitabilityChart({ revenue, costs, profit, isUsingStoredData = false }: ProfitabilityChartProps) {
  // إنشاء بيانات للرسم البياني مع مراعاة حالة الربح أو الخسارة
  const data = React.useMemo(() => {
    if (profit >= 0) {
      // حالة الربح
      return [
        { name: "الأرباح", value: profit, color: "#4caf50" },
        { name: "التكاليف", value: costs, color: "#ff5722" },
      ];
    } else {
      // حالة الخسارة - الإيرادات تمثل جزءًا من التكاليف
      return [
        { name: "الإيرادات", value: revenue, color: "#2196f3" },
        { name: "خسارة", value: Math.abs(profit), color: "#f44336" },
      ];
    }
  }, [revenue, costs, profit]);

  // حساب النسب المئوية
  const profitPercentage = (profit / revenue) * 100;
  const costsPercentage = (costs / revenue) * 100;

  const customTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-2 border shadow-sm rounded">
          <p className="font-semibold">{`${payload[0].name}: ${formatCurrency(payload[0].value)}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>تحليل الربحية</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={customTooltip} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">الإيرادات الشهرية</p>
              <p className="font-bold">{formatCurrency(revenue)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">التكاليف الشهرية</p>
              <p className="font-semibold">{formatCurrency(costs)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">صافي الربح</p>
              <p className={`font-bold ${profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                {formatCurrency(profit)}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">نسبة الربح</p>
              <p className={`font-bold ${profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                {profitPercentage.toFixed(1)}%
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">نسبة التكاليف</p>
              <p className="font-semibold">{costsPercentage.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">العائد الشهري</p>
              <p className={`font-bold ${profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                {formatCurrency(profit * 12)}
              </p>
            </div>
          </div>
        </div>
        
        {isUsingStoredData && (
          <div className="mt-4 pt-2 border-t text-sm text-center text-muted-foreground">
            بيانات من النشاط التجاري المحفوظ
          </div>
        )}
      </CardContent>
    </Card>
  );
}
