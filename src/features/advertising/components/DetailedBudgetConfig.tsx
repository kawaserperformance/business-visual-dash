
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { InfoTooltip } from "@/components/ui/info-tooltip";
import { BudgetRow } from "../types";

interface DetailedBudgetConfigProps {
  budgetRows: BudgetRow[];
  handleBudgetChange: (id: string, value: number) => void;
  handleCPMChange: (id: string, value: number) => void;
  handleCostPerResultChange: (id: string, value: number) => void;
  toggleRowActive: (id: string) => void;
  isEditing: boolean;
}

export const DetailedBudgetConfig: React.FC<DetailedBudgetConfigProps> = ({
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
        <div className="flex items-center justify-between">
          <CardTitle>تفاصيل توزيع الميزانية حسب الهدف</CardTitle>
          <InfoTooltip content={
            <div className="space-y-2">
              <p>هذا الجدول يوضح توزيع الميزانية على الأهداف المختلفة في كل منصة ومرحلة تسويقية.</p>
              <ul className="list-disc list-inside space-y-1">
                <li><strong>الميزانية:</strong> المبلغ المخصص لهذا الهدف</li>
                <li><strong>تكلفة النتيجة:</strong> متوسط تكلفة الحصول على نتيجة واحدة (نقرة، تفاعل، رسالة، إلخ)</li>
                <li><strong>CPM:</strong> تكلفة الألف ظهور للإعلان</li>
              </ul>
            </div>
          } />
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">نشط</TableHead>
                <TableHead>المنصة</TableHead>
                <TableHead>الهدف</TableHead>
                <TableHead>المرحلة</TableHead>
                <TableHead>الميزانية</TableHead>
                <TableHead>النسبة</TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    تكلفة النتيجة
                    <InfoTooltip content="متوسط تكلفة الحصول على نتيجة واحدة (نقرة، تسجيل، شراء، إلخ)" />
                  </div>
                </TableHead>
                <TableHead>النتائج</TableHead>
                <TableHead>
                  <div className="flex items-center gap-1">
                    CPM
                    <InfoTooltip content="تكلفة الألف ظهور - المبلغ الذي تدفعه مقابل 1000 ظهور لإعلانك" />
                  </div>
                </TableHead>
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
                  <TableCell>{row.platformName}</TableCell>
                  <TableCell>{row.objective}</TableCell>
                  <TableCell>
                    {row.funnelStage === "tofu" && "الوعي"}
                    {row.funnelStage === "mofu" && "الاهتمام"}
                    {row.funnelStage === "bofu" && "التحويل"}
                  </TableCell>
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
                  <TableCell>{Math.round(row.results).toLocaleString()}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={row.cpm}
                      onChange={(e) => handleCPMChange(row.id, Number(e.target.value))}
                      disabled={!isEditing || !row.isActive}
                      className="w-24"
                    />
                  </TableCell>
                  <TableCell>{Math.round(row.impressions).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};
