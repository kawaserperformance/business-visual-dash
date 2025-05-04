
import { useState, useEffect, useCallback } from "react";
import { generateBreakEvenChartData } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";

export const useBreakEvenCalculation = () => {
  const { 
    businessInfo, 
    businessParams, 
    calculationResults: results,
    syncBusinessInfoWithParams,
    updateBusinessParams,
    saveAllData
  } = useBusinessContext();
  
  const [isLoading, setIsLoading] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);
  
  // استخدام معلومات النشاط التجاري المحفوظة لتحديد استخدام البيانات
  const isUsingStoredData = businessInfo !== null && 
                            businessInfo.financialPlan.monthlyFixedCost > 0 && 
                            businessInfo.productsServices.averageUnitCost > 0;
  
  // توليد بيانات المخطط البياني لنقطة التعادل
  const breakEvenChartData = generateBreakEvenChartData(
    isUsingStoredData ? syncBusinessInfoWithParams(businessInfo) : businessParams, 
    results
  );
  
  // تبديل وضع التعديل
  const toggleEditMode = useCallback(() => {
    setIsEditMode(prev => !prev);
  }, []);
  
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
  
  // حفظ التغييرات وتحديث البيانات
  const saveChanges = useCallback(async (params) => {
    setIsLoading(true);
    try {
      updateBusinessParams(params);
      await saveAllData();
      toast.success("تم حفظ التغييرات", {
        description: "تم تحديث بيانات نقطة التعادل بنجاح"
      });
      setIsEditMode(false);
    } catch (error) {
      console.error("Error saving changes:", error);
      toast.error("حدث خطأ أثناء حفظ التغييرات", {
        description: "يرجى المحاولة مرة أخرى"
      });
    } finally {
      setIsLoading(false);
    }
  }, [updateBusinessParams, saveAllData]);
  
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
    isLoading,
    isEditMode,
    toggleEditMode,
    saveChanges
  };
};
