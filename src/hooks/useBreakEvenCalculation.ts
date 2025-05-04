
import { useState, useEffect, useCallback } from "react";
import { generateBreakEvenChartData } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";

export const useBreakEvenCalculation = () => {
  const { 
    businessInfo, 
    businessParams, 
    calculationResults: results,
    syncBusinessInfoWithParams
  } = useBusinessContext();
  
  const [isLoading, setIsLoading] = useState(true);
  
  // استخدام معلومات النشاط التجاري المحفوظة لتحديد استخدام البيانات
  const isUsingStoredData = businessInfo !== null && 
                            businessInfo.financialPlan.monthlyFixedCost > 0 && 
                            businessInfo.productsServices.averageUnitCost > 0;
  
  // توليد بيانات المخطط البياني لنقطة التعادل
  const breakEvenChartData = generateBreakEvenChartData(
    isUsingStoredData ? syncBusinessInfoWithParams(businessInfo) : businessParams, 
    results
  );
  
  // تحديث البيانات عند تغيير معلومات النشاط التجاري
  const refreshCalculations = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      try {
        if (businessInfo) {
          syncBusinessInfoWithParams(businessInfo);
          toast.success("تم تحديث البيانات", {
            id: "refresh-data",
            description: "تم تحديث جميع الحسابات بنجاح"
          });
        }
      } catch (error) {
        console.error("Error refreshing calculations:", error);
        toast.error("حدث خطأ أثناء تحديث البيانات", {
          id: "refresh-data"
        });
      } finally {
        setIsLoading(false);
      }
    }, 600); // تأخير قصير لإظهار حالة التحميل
  }, [businessInfo, syncBusinessInfoWithParams]);
  
  // تحميل البيانات عند بدء عرض الصفحة
  useEffect(() => {
    let timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  return {
    businessParams: isUsingStoredData ? syncBusinessInfoWithParams(businessInfo) : businessParams,
    results,
    breakEvenChartData,
    isUsingStoredData,
    refreshCalculations,
    isLoading
  };
};
