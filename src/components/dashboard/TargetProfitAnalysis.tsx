
import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { BusinessParams, CalculationResults, formatCurrency } from "@/utils/calculationUtils";

interface TargetProfitAnalysisProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  updateBusinessParams: ((params: Partial<BusinessParams>) => void) | null;
  readOnly?: boolean;
}

export function TargetProfitAnalysis({ 
  businessParams, 
  results, 
  updateBusinessParams,
  readOnly = false
}: TargetProfitAnalysisProps) {
  const [targetProfit, setTargetProfit] = useState(
    businessParams.targetProfit?.toString() || ""
  );
  
  const handleSave = () => {
    if (updateBusinessParams) {
      const profit = Number(targetProfit);
      updateBusinessParams({ targetProfit: isNaN(profit) ? undefined : profit });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>تحليل الربح المستهدف</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="target-profit">الربح الشهري المستهدف (ريال)</Label>
            <div className="flex gap-2">
              <Input
                id="target-profit"
                type="number"
                value={targetProfit}
                onChange={(e) => setTargetProfit(e.target.value)}
                placeholder="أدخل الربح المستهدف"
                className="flex-1"
                disabled={readOnly}
              />
              {!readOnly && updateBusinessParams && (
                <Button onClick={handleSave}>تطبيق</Button>
              )}
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-800/60 rounded-lg p-4">
            <h3 className="font-semibold mb-2">الوحدات المطلوبة للربح المستهدف</h3>
            {results.targetProfitUnits ? (
              <div className="text-3xl font-bold text-green-600">
                {Math.ceil(results.targetProfitUnits).toLocaleString()} وحدة
              </div>
            ) : (
              <div className="text-gray-500">لم يتم تحديد هدف للربح</div>
            )}
          </div>
        </div>
        
        <Separator />
        
        {/* Target profit metrics */}
        {results.targetProfitUnits && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 dark:bg-gray-800/60 rounded-lg p-4">
              <h3 className="font-semibold text-sm mb-1">الإيراد المطلوب</h3>
              <div className="text-xl font-bold">
                {formatCurrency(results.targetProfitRevenue!)}
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800/60 rounded-lg p-4">
              <h3 className="font-semibold text-sm mb-1">الزيادة عن نقطة التعادل</h3>
              <div className="text-xl font-bold">
                {Math.ceil(results.targetProfitUnits - results.breakEvenUnits).toLocaleString()} وحدة
              </div>
            </div>
            
            <div className="bg-gray-50 dark:bg-gray-800/60 rounded-lg p-4">
              <h3 className="font-semibold text-sm mb-1">نسبة الزيادة المطلوبة</h3>
              <div className="text-xl font-bold">
                {Math.round((results.targetProfitUnits / businessParams.monthlyUnits - 1) * 100)}%
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
