import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { BudgetRow } from "../types";
import { InfoTooltip } from "@/components/ui/info-tooltip";

// Add missing props to the DetailedBudgetConfigProps interface at the top of the file
export interface DetailedBudgetConfigProps {
  budgetRows: BudgetRow[];
  updateBudgetRow: (id: string, field: string, value: string | number | boolean) => void;
  toggleBudgetRow: (id: string) => void;
  addBudgetRow: () => void;
  deleteBudgetRow: (id: string) => void;
  totalBudget: number;
  setTotalBudget: (value: number) => void;
  isEditing: boolean;
}

export const DetailedBudgetConfig: React.FC<DetailedBudgetConfigProps> = ({
  budgetRows,
  updateBudgetRow,
  toggleBudgetRow,
  addBudgetRow,
  deleteBudgetRow,
  totalBudget,
  setTotalBudget,
  isEditing
}) => {
  const calculateBudget = (percentage: number) => {
    return (percentage / 100) * totalBudget;
  };

  const calculatePercentage = (budget: number) => {
    return (budget / totalBudget) * 100;
  };

  return (
    <div className="space-y-4">
      <Table>
        <TableCaption>توزيع الميزانية على الأهداف التسويقية المختلفة.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">نشط</TableHead>
            <TableHead>الهدف التسويقي</TableHead>
            <TableHead>الميزانية</TableHead>
            <TableHead>النسبة المئوية</TableHead>
            <TableHead>التكلفة لكل نتيجة</TableHead>
            <TableHead>النتائج المتوقعة</TableHead>
            <TableHead className="text-right">الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {budgetRows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-medium">
                <Switch
                  id={`active-${row.id}`}
                  checked={row.isActive}
                  onCheckedChange={() => toggleBudgetRow(row.id)}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.objective}
                  onChange={(e) => updateBudgetRow(row.id, "objective", e.target.value)}
                  disabled={!isEditing}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="number"
                  value={row.budget}
                  onChange={(e) => {
                    const newBudget = Number(e.target.value);
                    updateBudgetRow(row.id, "budget", newBudget);
                    const newPercentage = calculatePercentage(newBudget);
                    updateBudgetRow(row.id, "percentage", newPercentage);
                  }}
                  disabled={!isEditing}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="number"
                  value={row.percentage}
                  onChange={(e) => {
                    const newPercentage = Number(e.target.value);
                    updateBudgetRow(row.id, "percentage", newPercentage);
                    const newBudget = calculateBudget(newPercentage);
                    updateBudgetRow(row.id, "budget", newBudget);
                  }}
                  disabled={!isEditing}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="number"
                  value={row.costPerResult}
                  onChange={(e) => updateBudgetRow(row.id, "costPerResult", Number(e.target.value))}
                  disabled={!isEditing}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="number"
                  value={row.results}
                  onChange={(e) => updateBudgetRow(row.id, "results", Number(e.target.value))}
                  disabled={!isEditing}
                />
              </TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm" onClick={() => deleteBudgetRow(row.id)} disabled={!isEditing}>
                  حذف
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Button onClick={addBudgetRow} disabled={!isEditing}>إضافة هدف تسويقي جديد</Button>
    </div>
  );
};
