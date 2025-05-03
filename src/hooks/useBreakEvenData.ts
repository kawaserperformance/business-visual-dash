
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
  const isUsingStoredData = useMemo(() => {
    return businessInfo !== null && 
           businessInfo.financialPlan.monthlyFixedCost > 0 && 
           businessInfo.productsServices.averageUnitCost > 0;
  }, [businessInfo]);
  
  // استخدام useMemo لتجنب الحسابات المتكررة والتحديثات غير الضرورية
  const syncedBusinessParams = useMemo(() => {
    if (businessInfo && isUsingStoredData) {
      return syncBusinessInfoWithParams(businessInfo);
    }
    return businessParams;
  }, [businessInfo, businessParams, syncBusinessInfoWithParams, isUsingStoredData]);

  // توليد بيانات المخطط البياني لنقطة التعادل
  const breakEvenChartData = useMemo(() => {
    return generateBreakEvenChartData(syncedBusinessParams, results);
  }, [syncedBusinessParams, results]);

  return {
    businessParams: syncedBusinessParams,
    results,
    breakEvenChartData,
    isUsingStoredData
  };
};
