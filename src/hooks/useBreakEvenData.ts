
import { useMemo } from "react";
import { generateBreakEvenChartData } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useBreakEvenData = () => {
  const { 
    businessInfo, 
    businessParams, 
    calculationResults: results,
    syncBusinessInfoWithParams
  } = useBusinessContext();
  
  // استخدام معلومات النشاط التجاري المحفوظة لتحديث businessParams
  const syncedBusinessParams = useMemo(() => {
    if (businessInfo) {
      return syncBusinessInfoWithParams(businessInfo);
    }
    return businessParams;
  }, [businessInfo, businessParams, syncBusinessInfoWithParams]);

  // Generate chart data for the break-even analysis
  const breakEvenChartData = useMemo(() => {
    return generateBreakEvenChartData(syncedBusinessParams, results);
  }, [syncedBusinessParams, results]);

  return {
    businessParams: syncedBusinessParams,
    results,
    breakEvenChartData
  };
};
