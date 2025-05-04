
import React, { useState, useMemo, memo, useCallback } from "react";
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

function TargetProfitAnalysisComponent({ 
  businessParams, 
  results, 
  updateBusinessParams, 
  readOnly = false,
  isUsingStoredData = false
}: TargetProfitAnalysisProps) {
  // 1. 초기 상태값 최적화 - 불필요한 계산 없이 초기값 설정
  const defaultTargetProfit = useMemo(() => 
    businessParams.targetProfit || Math.round(results.monthlyProfit * 1.2)
  , [businessParams.targetProfit, results.monthlyProfit]);
  
  const [targetProfit, setTargetProfit] = useState<number>(defaultTargetProfit);
  
  // 2. 계산 로직 메모이제이션 - 의존성 배열을 명확하게 정의
  const {
    targetProfitUnits,
    targetProfitRevenue,
    unitsIncrease,
    percentageIncrease,
    fixedCosts
  } = useMemo(() => {
    const fixedCosts = businessParams.monthlyFixedCost + results.fixedMarketingCost;
    const contributionMargin = results.contributionMarginPerUnit || 1; // 0으로 나누기 방지
    
    const targetProfitUnits = (fixedCosts + targetProfit) / contributionMargin;
    const targetProfitRevenue = targetProfitUnits * results.sellingPrice;
    
    const currentUnits = businessParams.monthlyUnits || 1; // 0으로 나누기 방지
    const unitsIncrease = targetProfitUnits - currentUnits;
    const percentageIncrease = (unitsIncrease / currentUnits) * 100;
    
    return {
      targetProfitUnits,
      targetProfitRevenue,
      unitsIncrease,
      percentageIncrease,
      fixedCosts
    };
  }, [businessParams.monthlyFixedCost, businessParams.monthlyUnits, results.fixedMarketingCost, 
      results.contributionMarginPerUnit, results.sellingPrice, targetProfit]);
  
  // 3. 이벤트 핸들러 최적화 - useCallback 사용
  const handleTargetProfitChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setTargetProfit(isNaN(value) ? 0 : value);
  }, []);
  
  const handleApplyTargetProfit = useCallback(() => {
    if (updateBusinessParams) {
      updateBusinessParams({ targetProfit });
    }
  }, [updateBusinessParams, targetProfit]);

  // 4. 카드 데이터 메모이제이션
  const targetAnalysisData = useMemo(() => [
    {
      label: "الربح الشهري المستهدف:",
      value: formatCurrency(targetProfit)
    },
    {
      label: "عدد الوحدات المطلوبة:",
      value: `${Math.ceil(targetProfitUnits).toLocaleString()} وحدة`
    },
    {
      label: "الإيرادات المطلوبة:",
      value: formatCurrency(targetProfitRevenue)
    }
  ], [targetProfit, targetProfitUnits, targetProfitRevenue]);

  // 5. 결과 카드 데이터 메모이제이션
  const growthCards = useMemo(() => [
    {
      title: "زيادة المبيعات الشهرية",
      value: `${unitsIncrease > 0 ? "+" : ""}${Math.round(unitsIncrease).toLocaleString()} وحدة`,
      subtitle: percentageIncrease > 0 
        ? `زيادة بنسبة ${percentageIncrease.toFixed(1)}%`
        : `انخفاض بنسبة ${Math.abs(percentageIncrease).toFixed(1)}%`
    },
    {
      title: "إجمالي المبيعات المطلوبة",
      value: `${Math.ceil(targetProfitUnits).toLocaleString()} وحدة`,
      subtitle: `${formatCurrency(targetProfitRevenue)} إيرادات شهرية`
    },
    {
      title: "هامش المساهمة للوحدة",
      value: formatCurrency(results.contributionMarginPerUnit),
      subtitle: `${((results.contributionMarginPerUnit / results.sellingPrice) * 100).toFixed(1)}% من سعر البيع`
    },
    {
      title: "التكاليف الثابتة الشهرية",
      value: formatCurrency(fixedCosts),
      subtitle: `يشمل ${formatCurrency(results.fixedMarketingCost)} تكاليف تسويق ثابتة`
    }
  ], [unitsIncrease, percentageIncrease, targetProfitUnits, targetProfitRevenue, results.contributionMarginPerUnit, 
      results.sellingPrice, fixedCosts, results.fixedMarketingCost]);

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
                        onChange={handleTargetProfitChange}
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
                  {targetAnalysisData.map((item, index) => (
                    <div key={`analysis-${index}`} className="flex justify-between">
                      <span>{item.label}</span>
                      <span className="font-semibold">{item.value}</span>
                    </div>
                  ))}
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
                {growthCards.slice(0, 2).map((card, index) => (
                  <div key={`card-1-${index}`} className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
                    <p className="text-sm text-muted-foreground">{card.title}</p>
                    <p className="text-lg font-bold">{card.value}</p>
                    <p className="text-sm text-muted-foreground">{card.subtitle}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {growthCards.slice(2, 4).map((card, index) => (
                  <div key={`card-2-${index}`} className="bg-white dark:bg-gray-800 p-3 rounded-lg border">
                    <p className="text-sm text-muted-foreground">{card.title}</p>
                    <p className="text-lg font-bold">{card.value}</p>
                    <p className="text-sm text-muted-foreground">{card.subtitle}</p>
                  </div>
                ))}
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

// 6. 메모화를 통한 불필요한 리렌더링 방지
export const TargetProfitAnalysis = memo(TargetProfitAnalysisComponent);
