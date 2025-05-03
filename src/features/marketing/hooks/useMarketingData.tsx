
import React, { useState, useEffect, useMemo, useCallback } from "react";
import { 
  generateMarketingCostData, 
  calculateBusinessMetrics, 
  FunnelDistribution,
  CalculationResults
} from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { notification } from "@/utils/notification";
import { useDebouncedNotification } from "@/hooks/useDebouncedNotification";

export function useMarketingData() {
  const { 
    businessParams,
    calculationResults, 
    updateBusinessParams,
    businessInfo,
    updateBusinessInfo,
    saveAllData
  } = useBusinessContext();
  
  const { debouncedNotify } = useDebouncedNotification(1000);
  
  // استخدام useMemo لتجنب إعادة إنشاء الكائن في كل تحديث
  const initialFunnelDistribution = useMemo(() => ({
    tofu: businessParams.funnelDistribution.tofu,
    mofu: businessParams.funnelDistribution.mofu,
    bofu: businessParams.funnelDistribution.bofu
  }), []);
  
  // استخدام funnelDistribution من businessParams لكن الاحتفاظ بها في state محلي لتحديثات واجهة المستخدم
  const [funnelDistribution, setFunnelDistribution] = useState<FunnelDistribution>(initialFunnelDistribution);
  
  // مزامنة الحالة المحلية مع businessParams عندما تتغير
  useEffect(() => {
    const hasChanges = 
      funnelDistribution.tofu !== businessParams.funnelDistribution.tofu ||
      funnelDistribution.mofu !== businessParams.funnelDistribution.mofu ||
      funnelDistribution.bofu !== businessParams.funnelDistribution.bofu;
      
    if (hasChanges) {
      setFunnelDistribution(businessParams.funnelDistribution);
    }
  }, [
    businessParams.funnelDistribution.tofu,
    businessParams.funnelDistribution.mofu,
    businessParams.funnelDistribution.bofu
  ]);

  // تحديث funnel distribution في business params وmarketingStrategy عندما تتغير محليًا
  useEffect(() => {
    // فقط تحديث إذا كانت القيم مختلفة لتجنب التحديثات غير الضرورية
    const hasChanges = 
      funnelDistribution.tofu !== businessParams.funnelDistribution.tofu ||
      funnelDistribution.mofu !== businessParams.funnelDistribution.mofu ||
      funnelDistribution.bofu !== businessParams.funnelDistribution.bofu;
    
    if (hasChanges) {
      updateBusinessParams({
        funnelDistribution: funnelDistribution
      });
      
      // أيضًا تحديث marketingStrategy في businessInfo إذا كان متاحًا
      if (businessInfo?.marketingStrategy) {
        const updatedMarketingStrategy = {
          ...businessInfo.marketingStrategy,
          // تخزين funnel distribution في marketingStrategy أيضًا للاتساق
          funnelDistribution: funnelDistribution
        };
        updateBusinessInfo('marketingStrategy', updatedMarketingStrategy);
      }
    }
  }, [
    funnelDistribution.tofu,
    funnelDistribution.mofu,
    funnelDistribution.bofu,
    updateBusinessParams,
    businessInfo,
    updateBusinessInfo,
    businessParams.funnelDistribution.tofu,
    businessParams.funnelDistribution.mofu,
    businessParams.funnelDistribution.bofu
  ]);

  const handleFunnelDistributionChange = useCallback((stage: "tofu" | "mofu" | "bofu", value: number) => {
    setFunnelDistribution(prev => {
      // حساب كم نحن نغير هذه المرحلة
      const change = value - prev[stage];
      
      // إذا كان التغيير 0، لا تفعل أي شيء
      if (change === 0) return prev;
      
      // الحصول على المراحل الأخرى
      const otherStages = ["tofu", "mofu", "bofu"].filter(s => s !== stage) as Array<"tofu" | "mofu" | "bofu">;
      
      // حساب إجمالي المراحل الأخرى
      const otherTotal = otherStages.reduce((total, s) => total + prev[s], 0);
      
      if (otherTotal === 0) {
        // إذا كانت المراحل الأخرى 0، قم بتعيين هذه المرحلة إلى القيمة واترك الأخرى عند 0
        return { ...prev, [stage]: value };
      }
      
      // حساب قيم جديدة للمراحل الأخرى
      const newOtherValues = otherStages.map(s => {
        const proportion = prev[s] / otherTotal;
        // تقليل بنسبة التغيير
        return Math.max(0, Math.round(prev[s] - (change * proportion)));
      });
      
      // إنشاء توزيع جديد
      return {
        ...prev,
        [stage]: value,
        [otherStages[0]]: newOtherValues[0],
        [otherStages[1]]: newOtherValues[1]
      };
    });
  }, []);

  // حفظ التغييرات إلى Supabase/localStorage
  const handleSaveChanges = useCallback(async () => {
    try {
      // إظهار إشعار الحفظ
      notification.notify('info', "جارٍ حفظ استراتيجية التسويق...", {
        id: "marketing-strategy-save",
        duration: 2000
      });
      
      await saveAllData();
      
      debouncedNotify('success', "تم حفظ استراتيجية التسويق", "marketing-strategy-save", {
        description: "تم حفظ تغييرات استراتيجية التسويق بنجاح"
      });
    } catch (error) {
      notification.notify('error', "حدث خطأ أثناء حفظ البيانات", {
        id: "marketing-strategy-save",
        description: error instanceof Error ? error.message : "حدث خطأ غير متوقع"
      });
    }
  }, [saveAllData, debouncedNotify]);

  const validationError = useMemo(() => {
    return funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu !== 100
      ? "مجموع نسب توزيع القمع التسويقي يجب أن تكون 100%"
      : null;
  }, [funnelDistribution.tofu, funnelDistribution.mofu, funnelDistribution.bofu]);

  // توليد بيانات تكلفة التسويق باستخدام معلمات العمل الفعلية ونتائج الحساب
  const marketingCostData = useMemo(() => 
    generateMarketingCostData(businessParams, calculationResults),
    [businessParams, calculationResults]
  );

  // إعداد البيانات لرسم القمع
  const funnelChartData = useMemo(() => [
    { 
      name: "الوعي (TOFU)",
      value: calculationResults.funnelBudget?.tofu || 0
    },
    {
      name: "الاهتمام (MOFU)",
      value: calculationResults.funnelBudget?.mofu || 0
    },
    {
      name: "التحويل (BOFU)",
      value: calculationResults.funnelBudget?.bofu || 0
    }
  ].filter(item => item.value > 0), // فقط تضمين العناصر ذات القيم الإيجابية
  [calculationResults.funnelBudget]);

  return {
    funnelDistribution,
    results: calculationResults,
    marketingCostData,
    handleFunnelDistributionChange,
    handleSaveChanges,
    validationError,
    funnelChartData,
    businessParams
  };
}
