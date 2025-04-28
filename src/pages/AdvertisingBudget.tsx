
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";

interface BudgetRow {
  objective: string;
  budget: number;
  percentage: number;
  costPerResult: number;
  results: number;
  cpm: number;
  impressions: number;
}

export default function AdvertisingBudget() {
  const totalBudget = 300000;
  
  const budgetRows: BudgetRow[] = [
    {
      objective: "الوعي بالعلامة التجارية",
      budget: 30000,
      percentage: 10,
      costPerResult: 0.01,
      results: 3000000,
      cpm: 4,
      impressions: 7500000,
    },
    {
      objective: "تفاعل",
      budget: 30000,
      percentage: 10,
      costPerResult: 0.01,
      results: 3000000,
      cpm: 5,
      impressions: 6000000,
    },
    {
      objective: "رسائل",
      budget: 120000,
      percentage: 40,
      costPerResult: 15,
      results: 8000,
      cpm: 12,
      impressions: 10000000,
    },
    {
      objective: "Leads",
      budget: 120000,
      percentage: 40,
      costPerResult: 80,
      results: 1500,
      cpm: 5,
      impressions: 24000000,
    },
  ];

  const totalResults = {
    expectedSales: 9936000,
    openDeals: 276,
    sql: 1380,
    mql: 2300,
    spendingPercentage: 0.03,
    conversionValue: 36000,
    sqlConversion: 0.2,
    mqlConversion: 0.6,
  };

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">تخطيط الميزانية الإعلانية</h2>
        
        <Card>
          <CardHeader>
            <CardTitle>الميزانية الإعلانية وتوزيعها</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium">الميزانية الإجمالية:</label>
                <Input 
                  type="number"
                  value={totalBudget}
                  className="w-48"
                  readOnly
                />
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الهدف</TableHead>
                      <TableHead>الميزانية</TableHead>
                      <TableHead>النسبة</TableHead>
                      <TableHead>تكلفة النتيجة</TableHead>
                      <TableHead>النتائج</TableHead>
                      <TableHead>CPM</TableHead>
                      <TableHead>الظهور</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {budgetRows.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell>{row.objective}</TableCell>
                        <TableCell>{row.budget.toLocaleString()}</TableCell>
                        <TableCell>{row.percentage}%</TableCell>
                        <TableCell>{row.costPerResult}</TableCell>
                        <TableCell>{row.results.toLocaleString()}</TableCell>
                        <TableCell>{row.cpm}</TableCell>
                        <TableCell>{row.impressions.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-8 space-y-4">
                <h3 className="text-lg font-semibold">النتائج المتوقعة</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold">{totalResults.expectedSales.toLocaleString()}</div>
                      <p className="text-sm text-muted-foreground">إجمالي المبيعات المتوقعة</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold">{(totalResults.spendingPercentage * 100).toFixed(1)}%</div>
                      <p className="text-sm text-muted-foreground">نسبة الإنفاق من المبيعات</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold">
                        {totalResults.sqlConversion * 100}%
                      </div>
                      <p className="text-sm text-muted-foreground">نسبة تحويل SQL</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-2xl font-bold">
                        {totalResults.mqlConversion * 100}%
                      </div>
                      <p className="text-sm text-muted-foreground">نسبة تحويل MQL</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
