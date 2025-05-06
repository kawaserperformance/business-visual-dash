
import { useMemo, useState } from "react";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { generateBreakEvenChartData } from "@/utils/calculationUtils";
import { notification } from "@/utils/notification";

/**
 * هوك مسؤول عن إنشاء بيانات الرسم البياني لنقطة التعادل
 */
export const useBreakEvenChart = (
  businessParams: BusinessParams,
  results: CalculationResults,
  validateParams: (params: BusinessParams) => boolean
) => {
  // حالة الخطأ
  const [hasError, setHasError] = useState<boolean>(false);

  // توليد بيانات المخطط البياني لنقطة التعادل مع معالجة الأخطاء
  const breakEvenChartData = useMemo(() => {
    try {
      // تجنب إنشاء بيانات المخطط إذا كانت البيانات غير صالحة
      if (!validateParams(businessParams)) {
        setHasError(true);
        return [];
      }
      
      const data = generateBreakEvenChartData(businessParams, results);
      setHasError(false);
      return data;
    } catch (error) {
      console.error("خطأ في توليد بيانات مخطط نقطة التعادل:", error);
      setHasError(true);
      
      notification.error("خطأ في حسابات نقطة التعادل", {
        description: "حدث خطأ أثناء معالجة البيانات. يرجى التحقق من المدخلات والمحاولة مرة أخرى."
      });
      
      return [];
    }
  }, [businessParams, results, validateParams]);

  return {
    breakEvenChartData,
    hasError,
    setHasError
  };
};
