
import { useState, useEffect } from "react";

/**
 * خطاف لتأخير قيمة لفترة زمنية محددة
 * يستخدم لتحسين الأداء من خلال تقليل عدد التحديثات
 * 
 * @param value القيمة المراد تأخيرها
 * @param delay فترة التأخير بالمللي ثانية
 * @returns القيمة المؤخرة
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // تخزين القيمة بعد التأخير
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // تنظيف المؤقت عند تغيير القيمة أو إلغاء التحميل
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * خطاف لتأخير استدعاء دالة لفترة زمنية محددة
 * 
 * @param callback الدالة المراد تأخيرها
 * @param delay فترة التأخير بالمللي ثانية
 * @returns الدالة المؤخرة
 */
export function useDebouncedCallback<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  // تخزين المرجع للدالة الأصلية والمؤقت
  const [timer, setTimer] = useState<NodeJS.Timeout | null>(null);

  // تنظيف المؤقت عند إلغاء التحميل
  useEffect(() => {
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [timer]);

  // إرجاع دالة مؤخرة
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    
    const newTimer = setTimeout(() => {
      callback(...args);
    }, delay);
    
    setTimer(newTimer);
  };
}
