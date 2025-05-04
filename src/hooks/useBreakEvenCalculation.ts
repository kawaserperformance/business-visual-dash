
import { useMemo, useCallback, useState, useEffect } from 'react';
import { BusinessParams, CalculationResults, generateBreakEvenChartData } from '@/utils/calculationUtils';
import { useBusinessContext } from '@/contexts/BusinessContext';

/**
 * Hook مخصص لحسابات نقطة التعادل مع تخزين مؤقت للنتائج
 */
export const useBreakEvenCalculation = () => {
  const { 
    businessInfo, 
    businessParams: contextParams, 
    calculationResults: contextResults,
    syncBusinessInfoWithParams 
  } = useBusinessContext();
  
  const [lastUpdateTimestamp, setLastUpdateTimestamp] = useState<number>(Date.now());
  
  // تحقق من وجود بيانات النشاط المحفوظة واستخدامها
  const isUsingStoredData = useMemo(() => {
    return businessInfo !== null && 
           businessInfo.financialPlan?.monthlyFixedCost > 0 && 
           businessInfo.productsServices?.averageUnitCost > 0;
  }, [businessInfo]);
  
  // استخدام useMemo لمنع الحسابات المتكررة
  const syncedBusinessParams = useMemo(() => {
    if (businessInfo && isUsingStoredData) {
      const params = syncBusinessInfoWithParams(businessInfo);
      console.log('Synced parameters from business info');
      return params;
    }
    
    console.log('Using context parameters');
    return contextParams;
  }, [businessInfo, contextParams, syncBusinessInfoWithParams, isUsingStoredData]);

  // تنقية النتائج من سياق الأعمال، مع مذكرة النتائج
  const results = useMemo(() => {
    console.log('Calculation results refreshed');
    return contextResults;
  }, [contextResults, lastUpdateTimestamp]);

  // توليد بيانات المخطط البياني مع تخزين مؤقت
  const breakEvenChartData = useMemo(() => {
    console.log('Generating chart data...');
    return generateBreakEvenChartData(syncedBusinessParams, results);
  }, [syncedBusinessParams, results]);

  // مزود لإعادة حساب النتائج إذا لزم الأمر
  const refreshCalculations = useCallback(() => {
    console.log('Manually refreshing calculations');
    setLastUpdateTimestamp(Date.now());
  }, []);

  // إعادة حساب عند تغيير البيانات
  useEffect(() => {
    if (isUsingStoredData) {
      refreshCalculations();
    }
  }, [isUsingStoredData, businessInfo, refreshCalculations]);

  return {
    businessParams: syncedBusinessParams,
    results,
    breakEvenChartData,
    isUsingStoredData,
    refreshCalculations
  };
};
