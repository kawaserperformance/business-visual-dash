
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
      <CardHeader>
        <CardTitle>تحليل الحساسية</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>السيناريو</TableHead>
              <TableHead>تغيير الكمية</TableHead>
              <TableHead>تغيير السعر</TableHead>
              <TableHead>تغيير التكاليف الثابتة</TableHead>
              <TableHead>نقطة التعادل (وحدات)</TableHead>
              <TableHead>الربح الشهري</TableHead>
              <TableHead>العائد على الاستثمار</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scenarios.map((scenario) => (
              <TableRow key={scenario.name}>
                <TableCell className="font-medium">{scenario.name}</TableCell>
                <TableCell>
                  {scenario.unitChange > 0 ? '+' : ''}{scenario.unitChange}%
                </TableCell>
                <TableCell>
                  {scenario.priceChange > 0 ? '+' : ''}{scenario.priceChange}%
                </TableCell>
                <TableCell>
                  {scenario.fixedCostChange > 0 ? '+' : ''}{scenario.fixedCostChange}%
                </TableCell>
                <TableCell>{Math.round(scenario.breakEvenUnits)}</TableCell>
                <TableCell className={scenario.profit >= 0 ? "text-green-600" : "text-red-600"}>
                  {formatCurrency(scenario.profit)}
                </TableCell>
                <TableCell className={scenario.roi >= 0 ? "text-green-600" : "text-red-600"}>
                  {scenario.roi.toFixed(1)}%
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
