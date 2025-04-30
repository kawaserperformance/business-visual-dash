
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { BudgetRow } from "../types";

interface BudgetConfigurationProps {
  totalBudget: number;
  setTotalBudget: (value: number) => void;
  simulatedBudget: number;
  setSimulatedBudget: (value: number) => void;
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
        <CardTitle>الميزانية الإعلانية وتوزيعها</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-3">
            <label className="text-sm font-medium">الميزانية الإجمالية:</label>
            <div className="flex flex-col space-y-2">
              <Input 
                type="number"
                value={totalBudget}
                onChange={(e) => setTotalBudget(Number(e.target.value))}
                className="w-full"
                disabled={!isEditing}
              />
              <div className="pt-2">
                <label className="text-sm font-medium pb-1 block">محاكاة تأثير تغيير الميزانية:</label>
                <Slider
                  defaultValue={[totalBudget]}
                  max={500000}
                  step={10000}
                  onValueChange={(value) => setSimulatedBudget(value[0])}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground pt-1">
                  <span>100,000</span>
                  <span>300,000</span>
                  <span>500,000</span>
                </div>
              </div>
              {simulatedBudget !== totalBudget && (
                <Button 
                  size="sm" 
                  onClick={() => setTotalBudget(simulatedBudget)}
                  className="w-full mt-2"
                >
                  تطبيق الميزانية المقترحة: {simulatedBudget.toLocaleString()}
                </Button>
              )}
            </div>
          </div>

          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">نشط</TableHead>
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
                {budgetRows.map((row) => (
                  <TableRow key={row.id} className={row.isActive ? "" : "opacity-50"}>
                    <TableCell>
                      <input 
                        type="checkbox" 
                        checked={row.isActive} 
                        onChange={() => toggleRowActive(row.id)}
                        disabled={!isEditing}
                        className="w-4 h-4"
                      />
                    </TableCell>
                    <TableCell>{row.objective}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={row.budget}
                        onChange={(e) => handleBudgetChange(row.id, Number(e.target.value))}
                        disabled={!isEditing || !row.isActive}
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>{row.percentage}%</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={row.costPerResult}
                        onChange={(e) => handleCostPerResultChange(row.id, Number(e.target.value))}
                        disabled={!isEditing || !row.isActive}
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>{row.results.toLocaleString()}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={row.cpm}
                        onChange={(e) => handleCPMChange(row.id, Number(e.target.value))}
                        disabled={!isEditing || !row.isActive}
                        className="w-24"
                      />
                    </TableCell>
                    <TableCell>{row.impressions.toLocaleString()}</TableCell>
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
