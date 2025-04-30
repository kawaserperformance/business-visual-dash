
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResultMetrics } from "../types";

interface ExpectedResultsProps {
  totalResults: ResultMetrics;
}

export const ExpectedResults: React.FC<ExpectedResultsProps> = ({ totalResults }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>النتائج المتوقعة</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
            <div className="text-2xl font-bold">{totalResults.expectedSales.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">إجمالي المبيعات المتوقعة</p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
            <div className="text-2xl font-bold">{(totalResults.spendingPercentage * 100).toFixed(1)}%</div>
            <p className="text-sm text-muted-foreground">نسبة الإنفاق من المبيعات</p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
            <div className="text-2xl font-bold">{totalResults.sql.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">العملاء المؤهلين للمبيعات (SQL)</p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
            <div className="text-2xl font-bold">{totalResults.mql.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground">العملاء المؤهلين للتسويق (MQL)</p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
            <div className="text-2xl font-bold">{(totalResults.sqlConversion * 100)}%</div>
            <p className="text-sm text-muted-foreground">نسبة تحويل SQL</p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
            <div className="text-2xl font-bold">{(totalResults.mqlConversion * 100)}%</div>
            <p className="text-sm text-muted-foreground">نسبة تحويل MQL</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
