
import { useMemo } from "react";
import { generateSensitivityScenarios, generateCostBreakdownData, generateMarketingCostData } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useCostsData = () => {
  const { 
    businessParams, 
    calculationResults: results,
  } = useBusinessContext();

  // Generate cost breakdown data for the pie chart
  const costBreakdownData = useMemo(() => {
    return generateCostBreakdownData(businessParams, results);
  }, [businessParams, results]);

  // Generate marketing cost breakdown data for the pie chart
  const marketingCostData = useMemo(() => {
    return generateMarketingCostData(businessParams, results);
  }, [businessParams, results]);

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
