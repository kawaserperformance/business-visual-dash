
import { useMemo, useCallback, useState, useEffect, useRef } from 'react';
import { BusinessParams, CalculationResults, generateBreakEvenChartData } from '@/utils/calculationUtils';
import { useBusinessContext } from '@/contexts/BusinessContext';

/**
 * Hook مخصص لحسابات نقطة التعادل مع تخزين مؤقت للنتائج وتحسينات الأداء
 */
export const useBreakEvenCalculation = () => {
  const { 
    businessInfo, 
    businessParams: contextParams, 
    calculationResults: contextResults,
    syncBusinessInfoWithParams,
    isLoading: contextIsLoading 
  } = useBusinessContext();
  
  const [lastUpdateTimestamp, setLastUpdateTimestamp] = useState<number>(Date.now());
  // استخدام useRef لتتبع حالات الحساب السابقة ومنع العمليات المتكررة
  const prevParamsRef = useRef<BusinessParams | null>(null);
  const calculationsInProgress = useRef<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(contextIsLoading || false);
  
  // تحقق من وجود بيانات النشاط المحفوظة واستخدامها مع تخزين مؤقت للنتيجة
  const isUsingStoredData = useMemo(() => {
    if (!businessInfo) return false;
    
    return !!(businessInfo.financialPlan?.monthlyFixedCost > 0 && 
           businessInfo.productsServices?.averageUnitCost > 0);
  }, [businessInfo]);
  
  // تحسين تزامن المعلمات باستخدام تقنية مقارنة سريعة لتجنب الحسابات المتكررة
  const syncedBusinessParams = useMemo(() => {
    // التحقق من تغيير البيانات بالفعل قبل المزامنة
    if (businessInfo && isUsingStoredData) {
      // مقارنة سريعة قبل التزامن الكامل
      if (prevParamsRef.current && 
          prevParamsRef.current.monthlyFixedCost === contextParams.monthlyFixedCost &&
          prevParamsRef.current.unitDirectCost === contextParams.unitDirectCost &&
          prevParamsRef.current.monthlyUnits === contextParams.monthlyUnits) {
        return prevParamsRef.current;
      }
      
      const params = syncBusinessInfoWithParams(businessInfo);
      prevParamsRef.current = params;
      return params;
    }
    
    prevParamsRef.current = contextParams;
    return contextParams;
  }, [businessInfo, contextParams, syncBusinessInfoWithParams, isUsingStoredData]);

  // تنقية النتائج من سياق الأعمال مع منع العمليات المتكررة وتحسين الأداء
  const results = useMemo(() => {
    if (calculationsInProgress.current) {
      return contextResults;
    }
    
    return contextResults;
  }, [contextResults, lastUpdateTimestamp]);

  // توليد بيانات المخطط البياني مع تخزين مؤقت وتحسين الأداء
  const breakEvenChartData = useMemo(() => {
    // تجنب حسابات غير ضرورية عند عدم وجود بيانات كافية
    if (syncedBusinessParams.monthlyFixedCost <= 0 || syncedBusinessParams.unitDirectCost <= 0) {
      return [];
    }
    
    return generateBreakEvenChartData(syncedBusinessParams, results);
  }, [syncedBusinessParams, results]);

  // تحسين مزود إعادة حساب النتائج لمنع الحسابات المتكررة
  const refreshCalculations = useCallback(() => {
    if (calculationsInProgress.current) {
      console.log('تجاهل طلب إعادة الحساب لأن هناك عملية حساب جارية بالفعل');
      return;
    }
    
    setIsLoading(true);
    calculationsInProgress.current = true;
    console.log('جاري إعادة الحسابات...');
    
    setTimeout(() => {
      setLastUpdateTimestamp(Date.now());
      calculationsInProgress.current = false;
      setIsLoading(false);
    }, 300); // تأخير بسيط لدمج طلبات متعددة وإظهار حالة التحميل
  }, []);

  // تحسين إعادة الحساب عند تغيير البيانات مع تقليل عمليات إعادة الرندر
  useEffect(() => {
    if (isUsingStoredData && !calculationsInProgress.current) {
      refreshCalculations();
    }
  }, [isUsingStoredData, businessInfo, refreshCalculations]);

  // تزامن حالة التحميل مع السياق
  useEffect(() => {
    setIsLoading(contextIsLoading || calculationsInProgress.current);
  }, [contextIsLoading]);

  // تنظيف عند إلغاء تحميل المكون
  useEffect(() => {
    return () => {
      calculationsInProgress.current = false;
      prevParamsRef.current = null;
    };
  }, []);

  return {
    businessParams: syncedBusinessParams,
    results,
    breakEvenChartData,
    isUsingStoredData,
    refreshCalculations,
    isLoading
  };
};
