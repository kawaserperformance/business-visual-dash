
import { useState, useEffect, useCallback } from "react";
import { toast } from "@/components/ui/sonner";

export interface FunnelDistribution {
  tofu: number;
  mofu: number;
  bofu: number;
}

interface UseFunnelDistributionReturn {
  funnelDistribution: FunnelDistribution;
  validationError: string | null;
  handleFunnelDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  autoDistributeFunnel: () => void;
}

export const useFunnelDistribution = (initialDistribution = { tofu: 40, mofu: 40, bofu: 20 }): UseFunnelDistributionReturn => {
  const [funnelDistribution, setFunnelDistribution] = useState<FunnelDistribution>(initialDistribution);
  const [validationError, setValidationError] = useState<string | null>(null);

  // استخدام useEffect مع مصفوفة التبعيات المناسبة
  useEffect(() => {
    const total = funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu;
    
    if (total !== 100) {
      setValidationError(`مجموع نسب توزيع القمع التسويقي يجب أن يساوي 100% (النسبة الحالية: ${total}%)`);
    } else {
      setValidationError(null);
    }
  }, [funnelDistribution.tofu, funnelDistribution.mofu, funnelDistribution.bofu]);

  // استخدام useCallback لتحسين الأداء ومنع التحديثات غير الضرورية
  const handleFunnelDistributionChange = useCallback((stage: "tofu" | "mofu" | "bofu", value: number) => {
    setFunnelDistribution(prev => {
      // حساب مقدار التغيير في هذه المرحلة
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
        return Math.max(0, prev[s] - (change * proportion));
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

  // توزيع نسب القمع بالتساوي
  const autoDistributeFunnel = useCallback(() => {
    setFunnelDistribution({
      tofu: 33.33,
      mofu: 33.33,
      bofu: 33.34
    });
    toast.success("تم توزيع نسب القمع التسويقي بالتساوي");
  }, []);
  
  return {
    funnelDistribution,
    validationError,
    handleFunnelDistributionChange,
    autoDistributeFunnel
  };
};
