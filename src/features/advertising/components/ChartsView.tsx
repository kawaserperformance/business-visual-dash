
import React, { useMemo } from "react";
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
import { InsightsData, Platform } from "../types/budget-plan";
import { ROIProjection } from "./ROIProjection";
import { ResultMetrics } from "../types";

interface ChartsViewProps {
  platforms: Platform[];
  totalBudget: number;
}

export const ChartsView: React.FC<ChartsViewProps> = ({
  platforms,
  totalBudget
}) => {
  // Generate chart data from platforms
  const platformChartData = useMemo(() => {
    return platforms
      .filter(p => p.isSelected)
      .map(p => ({
        name: p.name,
        value: p.budget
      }));
  }, [platforms]);

  // Generate funnel stage data
  const funnelChartData = useMemo(() => {
    const data: Array<{name: string; label: string; value: number}> = [
      { name: "TOFU", label: "مرحلة الوعي", value: 0 },
      { name: "MOFU", label: "مرحلة الاهتمام", value: 0 },
      { name: "BOFU", label: "مرحلة التحويل", value: 0 }
    ];
    
    platforms.filter(p => p.isSelected).forEach(platform => {
      data[0].value += platform.funnelStages.tofu.budget;
      data[1].value += platform.funnelStages.mofu.budget;
      data[2].value += platform.funnelStages.bofu.budget;
    });
    
    return data;
  }, [platforms]);

  // Generate platform comparison data
  const platformComparisonData = useMemo(() => {
    return platforms
      .filter(p => p.isSelected)
      .map(p => ({
        name: p.name,
        TOFU: p.funnelStages.tofu.budget,
        MOFU: p.funnelStages.mofu.budget,
        BOFU: p.funnelStages.bofu.budget
      }));
  }, [platforms]);
  
  // Generate insights data for ROI projection
  const insightsData = useMemo(() => {
    // Create placeholder data based on budget
    const budgetRatio = totalBudget / 300000; // Base ratio on a standard budget
    
    const resultMetrics: ResultMetrics = {
      expectedSales: Math.round(9936000 * budgetRatio),
      openDeals: Math.round(276 * budgetRatio),
      sql: Math.round(1380 * budgetRatio),
      mql: Math.round(2300 * budgetRatio),
      spendingPercentage: 0.03,
      conversionValue: 36000,
      sqlConversion: 0.2,
      mqlConversion: 0.6,
    };
    
    // Create budget rows from platforms for insights
    const budgetRows = platforms
      .filter(p => p.isSelected)
      .flatMap(platform => {
        const rows = [];
        
        // Add row for each funnel stage
        if (platform.funnelStages.tofu.budget > 0) {
          rows.push({
            id: `${platform.id}-tofu`,
            objective: platform.funnelStages.tofu.objective,
            budget: platform.funnelStages.tofu.budget,
            percentage: platform.funnelStages.tofu.percentage,
            costPerResult: 0.01,
            results: platform.funnelStages.tofu.budget / 0.01,
            cpm: 4,
            impressions: (platform.funnelStages.tofu.budget / 4) * 1000,
            isActive: true,
            platform: platform.id,
            platformName: platform.name,
            funnelStage: "TOFU"
          });
        }
        
        if (platform.funnelStages.mofu.budget > 0) {
          rows.push({
            id: `${platform.id}-mofu`,
            objective: platform.funnelStages.mofu.objective,
            budget: platform.funnelStages.mofu.budget,
            percentage: platform.funnelStages.mofu.percentage,
            costPerResult: 0.1,
            results: platform.funnelStages.mofu.budget / 0.1,
            cpm: 8,
            impressions: (platform.funnelStages.mofu.budget / 8) * 1000,
            isActive: true,
            platform: platform.id,
            platformName: platform.name,
            funnelStage: "MOFU"
          });
        }
        
        if (platform.funnelStages.bofu.budget > 0) {
          rows.push({
            id: `${platform.id}-bofu`,
            objective: platform.funnelStages.bofu.objective,
            budget: platform.funnelStages.bofu.budget,
            percentage: platform.funnelStages.bofu.percentage,
            costPerResult: 1,
            results: platform.funnelStages.bofu.budget / 1,
            cpm: 15,
            impressions: (platform.funnelStages.bofu.budget / 15) * 1000,
            isActive: true,
            platform: platform.id,
            platformName: platform.name,
            funnelStage: "BOFU"
          });
        }
        
        return rows;
      });
      
    return { budgetRows, resultMetrics };
  }, [platforms, totalBudget]);
  
  // If no platforms selected, show message
  if (platforms.filter(p => p.isSelected).length === 0) {
    return (
      <div className="flex items-center justify-center p-8 bg-muted/50 rounded-lg">
        <p className="text-center text-muted-foreground">يرجى اختيار منصة واحدة على الأقل لعرض الرسوم البيانية</p>
      </div>
    );
  }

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
        </CardContent>
      </Card>
    </div>
  );
};
