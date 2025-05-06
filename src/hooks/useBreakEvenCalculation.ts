
import { useState, useEffect, useCallback, useMemo } from "react";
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
  
  // تحسين استخدام useMemo لتحديد استخدام البيانات المحفوظة
  const isUsingStoredData = useMemo(() => {
    return businessInfo !== null && 
      typeof businessInfo.financialPlan.monthlyFixedCost === 'number' && 
      businessInfo.financialPlan.monthlyFixedCost > 0 && 
      typeof businessInfo.productsServices.averageUnitCost === 'number' && 
      businessInfo.productsServices.averageUnitCost > 0;
  }, [businessInfo]);
  
  // تحسين أداء دمج البيانات باستخدام useMemo
  const mergedBusinessParams = useMemo(() => {
    if (isUsingStoredData && businessInfo) {
      return syncBusinessInfoWithParams(businessInfo);
    }
    return businessParams;
  }, [isUsingStoredData, businessInfo, businessParams, syncBusinessInfoWithParams]);
  
  // تحسين أداء توليد بيانات المخطط البياني باستخدام useMemo
  const breakEvenChartData = useMemo(() => {
    return generateBreakEvenChartData(
      mergedBusinessParams,
      results
    );
  }, [mergedBusinessParams, results]);
  
  // تبديل وضع التعديل
  const toggleEditMode = useCallback(() => {
    setIsEditMode(prev => !prev);
  }, []);
  
  // تحديث البيانات مع تحسين رسائل المستخدم
  const refreshCalculations = useCallback(() => {
    setIsLoading(true);
    
    const toastId = "refresh-data";
    toast.loading("جاري تحديث البيانات...", { id: toastId });
    
    setTimeout(() => {
      try {
        if (businessInfo) {
          syncBusinessInfoWithParams(businessInfo);
          toast.success("تم تحديث البيانات بنجاح", {
            id: toastId,
            description: "تم تحديث جميع الحسابات"
          });
        }
      } catch (error) {
        console.error("Error refreshing calculations:", error);
        toast.error("حدث خطأ أثناء تحديث البيانات", {
          id: toastId,
          description: "يرجى المحاولة مرة أخرى"
        });
      } finally {
        setIsLoading(false);
      }
    }, 600);
  }, [businessInfo, syncBusinessInfoWithParams]);
  
  // حفظ التغييرات مع إدارة أفضل للخطأ
  const saveChanges = useCallback(async (params) => {
    const toastId = "save-changes";
    toast.loading("جاري حفظ التغييرات...", { id: toastId });
    
    setIsLoading(true);
    try {
      updateBusinessParams(params);
      await saveAllData();
      toast.success("تم حفظ التغييرات بنجاح", {
        id: toastId,
        description: "تم تحديث بيانات نقطة التعادل"
      });
      setIsEditMode(false);
    } catch (error) {
      console.error("Error saving changes:", error);
      toast.error("حدث خطأ أثناء حفظ التغييرات", {
        id: toastId,
        description: "يرجى التأكد من صحة البيانات والمحاولة مرة أخرى"
      });
    } finally {
      setIsLoading(false);
    }
  }, [updateBusinessParams, saveAllData]);
  
  // تحسين تحميل البيانات عند بدء عرض الصفحة
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  return {
    businessParams: mergedBusinessParams,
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
