
import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { BusinessParams, CalculationResults, formatCurrency } from "@/utils/calculationUtils";
import { InfoIcon } from "lucide-react";

interface TargetProfitAnalysisProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  updateBusinessParams: ((params: Partial<BusinessParams>) => void) | null;
  readOnly?: boolean;
  isUsingStoredData?: boolean;
}

export function TargetProfitAnalysis({ 
  businessParams, 
  results, 
  updateBusinessParams, 
  readOnly = false,
  isUsingStoredData = false
}: TargetProfitAnalysisProps) {
  // حالة محلية لتخزين الربح المستهدف
  const [targetProfit, setTargetProfit] = useState<number>(
    businessParams.targetProfit || results.monthlyProfit * 1.2
  );
  
  // حساب عدد الوحدات اللازمة لتحقيق الربح المستهدف
  const fixedCosts = businessParams.monthlyFixedCost + results.fixedMarketingCost;
  const targetProfitUnits = (fixedCosts + targetProfit) / results.contributionMarginPerUnit;
  const targetProfitRevenue = targetProfitUnits * results.sellingPrice;
  
  // الزيادة المطلوبة عن المبيعات الحالية
  const currentUnits = businessParams.monthlyUnits;
  const unitsIncrease = targetProfitUnits - currentUnits;
  const percentageIncrease = (unitsIncrease / currentUnits) * 100;
  
  // تطبيق الربح المستهدف عند النقر على الزر
  const handleApplyTargetProfit = () => {
    if (updateBusinessParams) {
      updateBusinessParams({ targetProfit });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>تحليل الربح المستهدف</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className={`${readOnly ? "md:col-span-5" : "md:col-span-2"}`}>
            <div className="flex flex-col space-y-4">
              {!readOnly && (
                <>
                  <div>
                    <Label htmlFor="targetProfit">الربح الشهري المستهدف</Label>
                    <div className="flex mt-1">
                      <Input
                        id="targetProfit"
                        type="number"
                        value={targetProfit}
                        onChange={(e) => setTargetProfit(Number(e.target.value))}
                        className="flex-1"
                      />
                      <Button
                        onClick={handleApplyTargetProfit}
                        className="mr-2"
                      >
                        تطبيق
                      </Button>
                    </div>
                  </div>
                </>
              )}

              <div className="bg-primary/5 rounded-lg p-4">
                <h3 className="font-medium mb-2">تحليل الربح المستهدف</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>الربح الشهري المستهدف:</span>
                    <span className="font-semibold">{formatCurrency(targetProfit)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>عدد الوحدات المطلوبة:</span>
                    <span className="font-semibold">{Math.ceil(targetProfitUnits).toLocaleString()} وحدة</span>
                  </div>
                  <div className="flex justify-between">
                    <span>الإيرادات المطلوبة:</span>
                    <span className="font-semibold">{formatCurrency(targetProfitRevenue)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 bg-muted/30 rounded-lg p-4">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <InfoIcon className="h-5 w-5 text-blue-500 mt-0.5" />
                <div>
                  <h3 className="font-medium text-blue-800 dark:text-blue-300">النمو المطلوب لتحقيق الهدف</h3>
                  <p className="text-sm text-muted-foreground">
                    لتحقيق الربح المستهدف البالغ {formatCurrency(targetProfit)} شهرياً، يجب:
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
                  <p className="text-sm text-muted-foreground">زيادة المبيعات الشهرية</p>
                  <p className="text-lg font-bold">
                    {unitsIncrease > 0 ? "+" : ""}
                    {Math.round(unitsIncrease).toLocaleString()} وحدة
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {percentageIncrease > 0 
                      ? `زيادة بنسبة ${percentageIncrease.toFixed(1)}%`
                      : `انخفاض بنسبة ${Math.abs(percentageIncrease).toFixed(1)}%`}
                  </p>
                </div>
                
                <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
                  <p className="text-sm text-muted-foreground">إجمالي المبيعات المطلوبة</p>
                  <p className="text-lg font-bold">{Math.ceil(targetProfitUnits).toLocaleString()} وحدة</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(targetProfitRevenue)} إيرادات شهرية
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
                  <p className="text-sm text-muted-foreground">هامش المساهمة للوحدة</p>
                  <p className="text-lg font-bold">
                    {formatCurrency(results.contributionMarginPerUnit)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {((results.contributionMarginPerUnit / results.sellingPrice) * 100).toFixed(1)}% من سعر البيع
                  </p>
                </div>
                
                <div className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
                  <p className="text-sm text-muted-foreground">التكاليف الثابتة الشهرية</p>
                  <p className="text-lg font-bold">{formatCurrency(fixedCosts)}</p>
                  <p className="text-sm text-muted-foreground">
                    يشمل {formatCurrency(results.fixedMarketingCost)} تكاليف تسويق ثابتة
                  </p>
                </div>
              </div>
              
              {isUsingStoredData && (
                <div className="mt-2 pt-2 border-t text-sm text-muted-foreground">
                  تم حساب التحليل بناءً على البيانات الفعلية للنشاط التجاري
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
