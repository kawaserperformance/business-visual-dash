
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart, 
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from "recharts";
import { COLORS } from "../constants";
import { InsightsData } from "../types/budget-plan";
import { ROIProjection } from "./ROIProjection";
import { getBudgetChartData } from "../utils";

interface ChartsViewProps {
  platformChartData: Array<{name: string; value: number}>;
  funnelChartData: Array<{name: string; label: string; value: number}>;
  platformComparisonData: Array<{name: string; TOFU: number; MOFU: number; BOFU: number}>;
  insightsData: InsightsData;
  totalBudget: number;
}

export const ChartsView: React.FC<ChartsViewProps> = ({
  platformChartData,
  funnelChartData,
  platformComparisonData,
  insightsData,
  totalBudget
}) => {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">توزيع الميزانية على المنصات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={platformChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={(entry) => `${entry.name}: ${entry.value.toFixed(0)}`}
                  >
                    {platformChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => value.toFixed(2)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">توزيع الميزانية حسب مراحل المسار</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={funnelChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => value.toFixed(2)} />
                  <Bar dataKey="value" fill="#8B5CF6" name="الميزانية">
                    {funnelChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Bar>
                  <Legend />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">مقارنة توزيع الميزانية بين المنصات والمراحل</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: number) => value.toFixed(2)} />
                <Legend />
                <Bar dataKey="TOFU" name="مرحلة الوعي" fill="#8B5CF6" />
                <Bar dataKey="MOFU" name="مرحلة الاهتمام" fill="#00C49F" />
                <Bar dataKey="BOFU" name="مرحلة التحويل" fill="#FFBB28" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <ROIProjection totalBudget={totalBudget} />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">النتائج المتوقعة</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {insightsData.budgetRows.length > 0 ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h3 className="text-lg font-medium">المبيعات المتوقعة</h3>
                      <div className="text-4xl font-bold mt-2 text-primary">
                        {insightsData.resultMetrics.expectedSales}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h3 className="text-lg font-medium">عملاء محتملون مؤهلون</h3>
                      <div className="text-4xl font-bold mt-2 text-blue-500">
                        {insightsData.resultMetrics.sql}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h3 className="text-lg font-medium">عملاء محتملون</h3>
                      <div className="text-4xl font-bold mt-2 text-green-500">
                        {insightsData.resultMetrics.mql}
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4">
                    <div className="text-center">
                      <h3 className="text-lg font-medium">قيمة التحويل</h3>
                      <div className="text-4xl font-bold mt-2 text-amber-500">
                        {insightsData.resultMetrics.conversionValue}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            <div className="text-center p-6">
              <p>قم باختيار منصة واحدة على الأقل لعرض النتائج المتوقعة</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
