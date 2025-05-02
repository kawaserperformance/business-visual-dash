
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ResultMetrics } from "../types";
import { InfoTooltip } from "@/components/ui/info-tooltip";

// Update the ROIProjectionProps interface at the top of the file
export interface ROIProjectionProps {
  budgetData?: any[];
  insights?: string[];
  totalResults?: ResultMetrics;
  totalBudget: number;
}

export const ROIProjection: React.FC<ROIProjectionProps> = ({ 
  budgetData = [], 
  insights = [], 
  totalResults,
  totalBudget 
}) => {
  // If no budgetData provided, calculate totalBudget from prop
  const calculatedTotalBudget = budgetData.length ? budgetData.reduce((sum, row) => sum + row.budget, 0) : totalBudget;

  return (
    <Card className="col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          تحليل العائد على الاستثمار (ROI)
          <InfoTooltip content="تحليل مفصل للعائد المتوقع على الاستثمار بناءً على الميزانية المخصصة والأهداف المحددة" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="overflow-x-auto">
            <table className="w-full text-sm rtl:text-right">
              <thead>
                <tr>
                  <th className="px-4 py-2 font-medium">المؤشر</th>
                  <th className="px-4 py-2 font-medium">القيمة</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-t px-4 py-2">إجمالي الميزانية</td>
                  <td className="border-t px-4 py-2">
                    {calculatedTotalBudget.toLocaleString()}
                  </td>
                </tr>
                {totalResults && (
                  <>
                    <tr>
                      <td className="border-t px-4 py-2">المبيعات المتوقعة</td>
                      <td className="border-t px-4 py-2">{totalResults.expectedSales}</td>
                    </tr>
                    <tr>
                      <td className="border-t px-4 py-2">صفقات مفتوحة</td>
                      <td className="border-t px-4 py-2">{totalResults.openDeals}</td>
                    </tr>
                    <tr>
                      <td className="border-t px-4 py-2">SQLs</td>
                      <td className="border-t px-4 py-2">{totalResults.sql}</td>
                    </tr>
                    <tr>
                      <td className="border-t px-4 py-2">MQLs</td>
                      <td className="border-t px-4 py-2">{totalResults.mql}</td>
                    </tr>
                    <tr>
                      <td className="border-t px-4 py-2">نسبة الإنفاق</td>
                      <td className="border-t px-4 py-2">{totalResults.spendingPercentage}%</td>
                    </tr>
                    <tr>
                      <td className="border-t px-4 py-2">قيمة التحويل</td>
                      <td className="border-t px-4 py-2">{totalResults.conversionValue}</td>
                    </tr>
                    <tr>
                      <td className="border-t px-4 py-2">SQL Conversion</td>
                      <td className="border-t px-4 py-2">{totalResults.sqlConversion}</td>
                    </tr>
                    <tr>
                      <td className="border-t px-4 py-2">MQL Conversion</td>
                      <td className="border-t px-4 py-2">{totalResults.mqlConversion}</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>

          {insights.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold">
                نصائح لتحسين العائد على الاستثمار
              </h4>
              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                {insights.map((insight, index) => (
                  <li key={index}>{insight}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
