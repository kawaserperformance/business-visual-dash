
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/utils/calculationUtils";
import { BusinessParams, CalculationResults } from "@/utils/types/business";
import { calculateBusinessMetrics } from "@/utils/calculations/core";
import { ModernProgressBar } from "@/components/charts/ModernProgressBar";

interface TargetProfitAnalysisProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
}

export function TargetProfitAnalysis({
  businessParams,
  results,
  updateBusinessParams
}: TargetProfitAnalysisProps) {
  const [targetProfit, setTargetProfit] = useState<number>(
    businessParams.targetProfit || results.monthlyProfit * 1.2
  );

  const handleTargetProfitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    setTargetProfit(isNaN(value) ? 0 : value);
  };

  const applyTargetProfit = () => {
    updateBusinessParams({ targetProfit });
  };

  // حساب نسبة الإنجاز نحو الربح المستهدف
  const progressPercentage = results.monthlyProfit > 0 && targetProfit > 0
    ? Math.min((results.monthlyProfit / targetProfit) * 100, 100)
    : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>تحليل الربح المستهدف وهامش الأمان</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* قسم إدخال وتحليل الربح المستهدف */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">الربح المستهدف</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex-1">
              <Label htmlFor="targetProfit">الربح الشهري المستهدف</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="targetProfit"
                  type="number"
                  value={targetProfit}
                  onChange={handleTargetProfitChange}
                />
                <Button onClick={applyTargetProfit}>تطبيق</Button>
              </div>
            </div>
          </div>

          {results.targetProfitUnits && (
            <div className="space-y-3 bg-secondary/10 p-4 rounded-lg">
              <div>
                <span className="text-sm text-muted-foreground">الوحدات المطلوبة لتحقيق الربح المستهدف</span>
                <div className="text-2xl font-bold">{Math.ceil(results.targetProfitUnits).toLocaleString()} وحدة</div>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">المبيعات المطلوبة لتحقيق الربح المستهدف</span>
                <div className="text-2xl font-bold">{formatCurrency(results.targetProfitRevenue || 0)} ريال</div>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">نسبة الإنجاز نحو الربح المستهدف</span>
                <ModernProgressBar
                  title=""
                  value={progressPercentage}
                  colorScheme="success"
                  formatter={(value) => `${value.toFixed(1)}%`}
                  size="md"
                />
              </div>
            </div>
          )}
        </div>

        {/* قسم تحليل هامش الأمان */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">هامش الأمان</h3>
          {results.marginOfSafety !== undefined && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-100 dark:border-green-800">
                <span className="text-sm text-muted-foreground">هامش الأمان (بالوحدات)</span>
                <div className="text-2xl font-bold">{Math.floor(results.marginOfSafety).toLocaleString()} وحدة</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-100 dark:border-green-800">
                <span className="text-sm text-muted-foreground">هامش الأمان (كنسبة)</span>
                <div className="text-2xl font-bold">{results.marginOfSafetyPercentage?.toFixed(1)}%</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-100 dark:border-green-800">
                <span className="text-sm text-muted-foreground">هامش الأمان (بالإيرادات)</span>
                <div className="text-2xl font-bold">{formatCurrency(results.marginOfSafetyRevenue || 0)} ريال</div>
              </div>
            </div>
          )}
          
          <div className="bg-secondary/10 p-4 rounded-lg">
            <h4 className="font-medium mb-2">تفسير هامش الأمان</h4>
            {results.marginOfSafetyPercentage !== undefined && (
              <p className="text-muted-foreground text-sm">
                {results.marginOfSafetyPercentage <= 0 ? (
                  "أنت حالياً تعمل تحت نقطة التعادل، وبالتالي ليس لديك هامش أمان. يجب زيادة المبيعات للوصول إلى نقطة التعادل."
                ) : results.marginOfSafetyPercentage < 15 ? (
                  "هامش الأمان لديك منخفض (أقل من 15%)، مما يعني أنك معرض لمخاطر الخسارة إذا انخفضت المبيعات بشكل طفيف. حاول تحسين هذه النسبة."
                ) : results.marginOfSafetyPercentage < 30 ? (
                  "هامش الأمان لديك متوسط، يمكنك تحمل انخفاض المبيعات بنسبة تصل إلى " + results.marginOfSafetyPercentage.toFixed(1) + "% قبل الوصول إلى نقطة التعادل."
                ) : (
                  "هامش الأمان لديك جيد، يمكنك تحمل انخفاض المبيعات بنسبة تصل إلى " + results.marginOfSafetyPercentage.toFixed(1) + "% قبل الوصول إلى نقطة التعادل."
                )}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
