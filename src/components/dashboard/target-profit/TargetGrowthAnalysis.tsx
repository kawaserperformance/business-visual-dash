
import React, { useMemo } from "react";
import { InfoIcon } from "lucide-react";
import { BusinessParams, CalculationResults, formatCurrency } from "@/utils/calculationUtils";
import { GrowthMetricCard } from "./GrowthMetricCard";

interface TargetGrowthAnalysisProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  targetProfitMetrics: {
    targetProfitUnits: number;
    targetProfitRevenue: number;
    unitsIncrease: number;
    percentageIncrease: number;
  };
  fixedCosts: number;
  isUsingStoredData?: boolean;
}

export function TargetGrowthAnalysis({
  businessParams,
  results,
  targetProfitMetrics,
  fixedCosts,
  isUsingStoredData = false
}: TargetGrowthAnalysisProps) {
  // Generate growth cards data
  const growthCards = useMemo(() => [
    {
      title: "زيادة المبيعات الشهرية",
      value: `${targetProfitMetrics.unitsIncrease > 0 ? "+" : ""}${Math.round(targetProfitMetrics.unitsIncrease).toLocaleString()} وحدة`,
      subtitle: targetProfitMetrics.percentageIncrease > 0 
        ? `زيادة بنسبة ${targetProfitMetrics.percentageIncrease.toFixed(1)}%`
        : `انخفاض بنسبة ${Math.abs(targetProfitMetrics.percentageIncrease).toFixed(1)}%`
    },
    {
      title: "إجمالي المبيعات المطلوبة",
      value: `${Math.ceil(targetProfitMetrics.targetProfitUnits).toLocaleString()} وحدة`,
      subtitle: `${formatCurrency(targetProfitMetrics.targetProfitRevenue)} إيرادات شهرية`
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
  ], [targetProfitMetrics, results.contributionMarginPerUnit, results.sellingPrice, fixedCosts, results.fixedMarketingCost]);

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <InfoIcon className="h-5 w-5 text-blue-500 mt-0.5" />
        <div>
          <h3 className="font-medium text-blue-800 dark:text-blue-300">النمو المطلوب لتحقيق الهدف</h3>
          <p className="text-sm text-muted-foreground">
            لتحقيق الربح المستهدف البالغ {formatCurrency(targetProfitMetrics.targetProfitUnits * results.contributionMarginPerUnit - fixedCosts)} شهرياً، يجب:
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {growthCards.slice(0, 2).map((card, index) => (
          <GrowthMetricCard key={`card-1-${index}`} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {growthCards.slice(2, 4).map((card, index) => (
          <GrowthMetricCard key={`card-2-${index}`} {...card} />
        ))}
      </div>
      
      {isUsingStoredData && (
        <div className="mt-2 pt-2 border-t text-sm text-muted-foreground">
          تم حساب التحليل بناءً على البيانات الفعلية للنشاط التجاري
        </div>
      )}
    </div>
  );
}
