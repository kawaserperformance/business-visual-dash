
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency } from "@/utils/calculationUtils";

interface SensitivityScenario {
  name: string;
  unitChange: number;
  priceChange: number;
  fixedCostChange: number;
  breakEvenUnits: number;
  profit: number;
  roi: number;
}

interface SensitivityAnalysisTableProps {
  scenarios: SensitivityScenario[];
}

export function SensitivityAnalysisTable({ scenarios }: SensitivityAnalysisTableProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg md:text-xl">تحليل الحساسية</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <div className="min-w-max">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="whitespace-nowrap">السيناريو</TableHead>
                <TableHead className="whitespace-nowrap">تغيير الكمية</TableHead>
                <TableHead className="whitespace-nowrap">تغيير السعر</TableHead>
                <TableHead className="whitespace-nowrap">تغيير التكاليف الثابتة</TableHead>
                <TableHead className="whitespace-nowrap">نقطة التعادل (وحدات)</TableHead>
                <TableHead className="whitespace-nowrap">الربح الشهري</TableHead>
                <TableHead className="whitespace-nowrap">العائد على الاستثمار</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {scenarios.map((scenario) => (
                <TableRow key={scenario.name}>
                  <TableCell className="font-medium whitespace-nowrap">{scenario.name}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {scenario.unitChange > 0 ? '+' : ''}{scenario.unitChange}%
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    {scenario.priceChange > 0 ? '+' : ''}{scenario.priceChange}%
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    {scenario.fixedCostChange > 0 ? '+' : ''}{scenario.fixedCostChange}%
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{Math.round(scenario.breakEvenUnits)}</TableCell>
                  <TableCell className={`whitespace-nowrap ${scenario.profit >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {formatCurrency(scenario.profit)}
                  </TableCell>
                  <TableCell className={`whitespace-nowrap ${scenario.roi >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {scenario.roi.toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
