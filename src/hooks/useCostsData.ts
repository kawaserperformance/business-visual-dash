
import { useMemo } from "react";
import { 
  generateSensitivityScenarios, 
  generateCostBreakdownData, 
  generateMarketingCostData, 
  BusinessParams,
  CalculationResults
} from '@/utils/calculationUtils';

/**
 * Hook لتحليل بيانات التكاليف وتقديم توصيات لتحسين الأداء المالي
 */
export const useCostsData = (
  businessParams: BusinessParams,
  calculationResults: CalculationResults
) => {
  // توليد بيانات تحليل الحساسية باستخدام useMemo لتحسين الأداء
  const sensitivityScenarios = useMemo(() => {
    if (!businessParams) return [];
    return generateSensitivityScenarios(businessParams);
  }, [businessParams]);

  // توليد بيانات توزيع التكاليف
  const costBreakdownData = useMemo(() => {
    if (!businessParams || !calculationResults) return [];
    return generateCostBreakdownData(businessParams, calculationResults);
  }, [businessParams, calculationResults]);

  // توليد بيانات تكاليف التسويق
  const marketingCostData = useMemo(() => {
    if (!businessParams || !calculationResults) return [];
    return generateMarketingCostData(businessParams, calculationResults);
  }, [businessParams, calculationResults]);

  // تحليل البيانات وتقديم توصيات لتحسين الأداء المالي
  const recommendations = useMemo(() => {
    if (!businessParams || !calculationResults) return [];
    
    const recommendations = [];
    
    // التحقق من نسبة هامش الأمان
    const safetyMarginPercentage = calculationResults.marginOfSafetyPercentage || 0;
    if (safetyMarginPercentage < 20) {
      recommendations.push({
        title: "زيادة هامش الأمان",
        description: "هامش الأمان الحالي منخفض، يُنصح بزيادة المبيعات أو تقليل التكاليف الثابتة",
        priority: "high"
      });
    }
    
    // التحقق من تكاليف التسويق
    const totalMarketingCostPercentage = calculationResults.totalMarketingCost / calculationResults.totalMonthlySales * 100;
    if (totalMarketingCostPercentage > 30) {
      recommendations.push({
        title: "تكاليف تسويق مرتفعة",
        description: "نسبة تكاليف التسويق من المبيعات مرتفعة، قد ترغب في مراجعة فعالية حملاتك التسويقية",
        priority: "medium"
      });
    }
    
    // التحقق من نسبة ROI
    if (calculationResults.roi < 0.5 && calculationResults.paybackPeriodMonths > 12) {
      recommendations.push({
        title: "العائد على الاستثمار منخفض",
        description: "فترة استرداد رأس المال طويلة، قد ترغب في زيادة الإيرادات أو تقليل الاستثمار الأولي",
        priority: "high"
      });
    }
    
    return recommendations;
  }, [businessParams, calculationResults]);

  // بيانات إضافية لتحليل التكاليف
  const additionalAnalytics = useMemo(() => {
    if (!businessParams || !calculationResults) return null;

    const breakEvenRatio = calculationResults.breakEvenUnits / businessParams.monthlyUnits;
    const profitabilityIndex = calculationResults.monthlyProfit / calculationResults.totalMonthlyCost;
    
    return {
      breakEvenRatio: isNaN(breakEvenRatio) ? 0 : breakEvenRatio,
      profitabilityIndex: isNaN(profitabilityIndex) ? 0 : profitabilityIndex,
      costPerUnitSold: calculationResults.totalMonthlyCost / businessParams.monthlyUnits,
      contributionMarginRatio: calculationResults.contributionMarginPerUnit / calculationResults.sellingPrice
    };
  }, [businessParams, calculationResults]);

  return {
    businessParams,
    results: calculationResults,
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios,
    recommendations,
    additionalAnalytics
  };
};
