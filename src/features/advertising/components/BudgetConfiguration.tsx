
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BudgetRow } from "../types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { formatCurrency } from "@/utils/calculationUtils";

interface BudgetConfigurationProps {
  totalBudget: number;
  setTotalBudget: (budget: number) => void;
  simulatedBudget: number;
  setSimulatedBudget: (budget: number) => void;
  budgetRows: BudgetRow[];
  handleBudgetChange: (id: string, value: number) => void;
  handleCPMChange: (id: string, value: number) => void;
  handleCostPerResultChange: (id: string, value: number) => void;
  toggleRowActive: (id: string) => void;
  isEditing: boolean;
}

export const BudgetConfiguration: React.FC<BudgetConfigurationProps> = ({
  totalBudget,
  setTotalBudget,
  simulatedBudget,
  setSimulatedBudget,
  budgetRows,
  handleBudgetChange,
  handleCPMChange,
  handleCostPerResultChange,
  toggleRowActive,
  isEditing,
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>تكوين الميزانية</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="w-full md:w-1/2">
              <label className="text-sm font-medium mb-1 block">الميزانية الإجمالية</label>
              <Input
                type="number"
                min={0}
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
                disabled={!isEditing}
              />
            </div>
            <div className="w-full md:w-1/2">
              <label className="text-sm font-medium mb-1 block">محاكاة الميزانية</label>
              <Slider
                value={[simulatedBudget]}
                min={totalBudget * 0.5}
                max={totalBudget * 2}
                step={1000}
                onValueChange={(value) => setSimulatedBudget(value[0])}
                disabled={!isEditing}
              />
              <div className="text-sm mt-1 text-muted-foreground text-center">
                {formatCurrency(simulatedBudget)}
              </div>
            </div>
          </div>

          <div className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">نشط</TableHead>
                  <TableHead>الهدف</TableHead>
                  <TableHead>الميزانية</TableHead>
                  <TableHead>تكلفة النتيجة</TableHead>
                  <TableHead>CPM</TableHead>
                  <TableHead>النتائج المتوقعة</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {budgetRows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <Switch
                        checked={row.isActive}
                        onCheckedChange={() => toggleRowActive(row.id)}
                        disabled={!isEditing}
                      />
                    </TableCell>
                    <TableCell>{row.objective}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min={0}
                        value={row.budget}
                        onChange={(e) => handleBudgetChange(row.id, Number(e.target.value))}
                        disabled={!isEditing || !row.isActive}
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min={0}
                        value={row.costPerResult}
                        onChange={(e) => handleCostPerResultChange(row.id, Number(e.target.value))}
                        disabled={!isEditing || !row.isActive}
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min={0}
                        value={row.cpm}
                        onChange={(e) => handleCPMChange(row.id, Number(e.target.value))}
                        disabled={!isEditing || !row.isActive}
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>
                      {row.isActive ? row.results.toLocaleString() : "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
