
import { useMemo } from "react";
import { generateBreakEvenChartData } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useBreakEvenData = () => {
  const { 
    businessParams, 
    calculationResults: results,
  } = useBusinessContext();

  // Generate chart data for the break-even analysis
  const breakEvenChartData = useMemo(() => {
    return generateBreakEvenChartData(businessParams, results);
  }, [businessParams, results]);

  return {
    businessParams,
    results,
    breakEvenChartData
  };
};
