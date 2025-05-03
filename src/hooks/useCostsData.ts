
import { useMemo } from "react";
import { 
  generateSensitivityScenarios, 
  generateCostBreakdownData, 
  generateMarketingCostData, 
  BusinessParams,
  CalculationResults
} from "@/utils/calculationUtils";

export const useCostsData = (
  businessParams: BusinessParams,
  calculationResults: CalculationResults
) => {
  // توليد بيانات تحليل الحساسية
  const sensitivityScenarios = useMemo(() => {
    return generateSensitivityScenarios(businessParams);
  }, [businessParams]);

  // توليد بيانات توزيع التكاليف
  const costBreakdownData = useMemo(() => {
    return generateCostBreakdownData(businessParams, calculationResults);
  }, [businessParams, calculationResults]);

  // توليد بيانات تكاليف التسويق
  const marketingCostData = useMemo(() => {
    return generateMarketingCostData(businessParams, calculationResults);
  }, [businessParams, calculationResults]);

  return {
    businessParams,
    results: calculationResults,
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios
  };
};
