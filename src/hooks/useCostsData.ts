
import { useMemo } from "react";
import { generateSensitivityScenarios } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useCostsData = () => {
  const { 
    businessParams, 
    calculationResults: results,
  } = useBusinessContext();

  // Generate cost breakdown data for the pie chart
  const costBreakdownData = useMemo(() => {
    return [
      { name: "التكاليف الثابتة", value: businessParams.monthlyFixedCost, color: "#2563eb" },
      { name: "تكاليف متغيرة", value: results.monthlyVariableCost, color: "#0d9488" },
      { name: "تكاليف التسويق", value: results.totalMarketingCost, color: "#7c3aed" },
    ];
  }, [businessParams.monthlyFixedCost, results.monthlyVariableCost, results.totalMarketingCost]);

  // Generate marketing cost breakdown data for the pie chart
  const marketingCostData = useMemo(() => {
    return [
      { name: "تكاليف الإعلانات", value: businessParams.marketingCosts.advertisingCostPercentage * results.totalMonthlySales / 100, color: "#2563eb" },
      { name: "إنتاج المحتوى", value: businessParams.marketingCosts.contentProductionCost, color: "#0d9488" },
      { name: "تسويق المؤثرين", value: businessParams.marketingCosts.influencerCost, color: "#7c3aed" },
      { name: "فريق التسويق", value: businessParams.marketingCosts.marketingTeamCost, color: "#f59e0b" },
    ];
  }, [businessParams.marketingCosts, results.totalMonthlySales]);

  // Generate sensitivity scenarios for the table
  const sensitivityScenarios = useMemo(() => {
    return generateSensitivityScenarios(businessParams);
  }, [businessParams]);

  return {
    businessParams,
    results,
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios
  };
};
