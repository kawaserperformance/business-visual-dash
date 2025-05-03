
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { formatCurrency } from "@/utils/calculationUtils";
import { InfoIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface CostBreakdownChartProps {
  data: Array<{ name: string; value: number; color: string }>;
  isUsingStoredData?: boolean;
}

export function CostBreakdownChart({ data, isUsingStoredData = false }: CostBreakdownChartProps) {
  // حساب إجمالي التكاليف
  const totalCost = data.reduce((sum, item) => sum + item.value, 0);
  
  // تنسيق بيانات التوزيع النسبي
  const formattedData = data.map((item) => ({
    ...item,
    percentage: ((item.value / totalCost) * 100).toFixed(1)
  }));

  // دالة عرض tooltip مخصص
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="bg-white dark:bg-gray-800 p-2 border shadow-sm rounded">
          <p className="font-semibold">{`${item.name}: ${formatCurrency(item.value)}`}</p>
          <p className="text-sm text-muted-foreground">{`${item.percentage}% من إجمالي التكاليف`}</p>
        </div>
      );
    }
    return null;
  };

  // Custom renderer for the Pie Chart legend
  const renderLegend = (props: any) => {
    const { payload } = props;
    
    return (
      <div className="flex flex-wrap justify-center gap-3 mt-2">
        {payload.map((entry: any, index: number) => (
          <div key={`legend-${index}`} className="flex items-center gap-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  // عرض رسالة في حال عدم وجود بيانات
  if (!data || data.length === 0 || totalCost === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>توزيع التكاليف</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex flex-col items-center justify-center space-y-4 text-center p-6">
          <InfoIcon className="h-10 w-10 text-muted-foreground" />
          <div>
            <h3 className="font-bold text-lg">لا توجد بيانات تكاليف</h3>
            <p className="text-muted-foreground mb-4">
              يرجى إدخال بيانات التكاليف لعرض تحليل توزيع التكاليف
            </p>
            <Link to="/business-info">
              <Button>إضافة بيانات التكاليف</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>توزيع التكاليف</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={formattedData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {formattedData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend content={renderLegend} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="font-semibold mb-4">تفاصيل التكاليف</h3>
            <div className="space-y-3">
              {formattedData.map((item, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-4 h-4 rounded-sm"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span>{item.name}</span>
                  </div>
                  <div className="text-left">
                    <p className="font-medium">{formatCurrency(item.value)}</p>
                    <p className="text-xs text-muted-foreground">{item.percentage}%</p>
                  </div>
                </div>
              ))}
              <div className="pt-2 mt-2 border-t flex justify-between">
                <span className="font-semibold">الإجمالي:</span>
                <span className="font-semibold">{formatCurrency(totalCost)}</span>
              </div>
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
