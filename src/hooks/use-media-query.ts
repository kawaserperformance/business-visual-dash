
import { useState, useEffect } from "react";

/**
 * هوك مخصص للتصميم المتجاوب
 * @param query سلسلة استعلام CSS الإعلامية
 * @returns قيمة منطقية تشير إلى ما إذا كان الاستعلام الإعلامي يتطابق
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    // التحقق مما إذا كانت النافذة موجودة (جانب العميل)
    if (typeof window !== "undefined") {
      return window.matchMedia(query).matches;
    }
    return false;
  });

  useEffect(() => {
    // حماية للعرض من جانب الخادم
    if (typeof window === "undefined") return undefined;
    
    const mediaQuery = window.matchMedia(query);
    
    // التحقق الأولي
    setMatches(mediaQuery.matches);
    
    // إنشاء دالة مستمع للحدث
    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };
    
    // الطريقة الحديثة لإضافة المستمع
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
    } else {
      // وسيلة احتياطية للمتصفحات القديمة
      mediaQuery.addListener(handleChange);
    }
    
    // التنظيف
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleChange);
      } else {
        // وسيلة احتياطية للمتصفحات القديمة
        mediaQuery.removeListener(handleChange);
      }
    };
  }, [query]);

  return matches;
}

// نقاط التوقف المحددة مسبقًا للاتساق
export const breakpoints = {
  sm: '(min-width: 640px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1280px)',
  '2xl': '(min-width: 1536px)',
  // استعلامات عكسية أولاً للجوال
  notSm: '(max-width: 639px)',
  notMd: '(max-width: 767px)',
  notLg: '(max-width: 1023px)',
  notXl: '(max-width: 1279px)',
  not2xl: '(max-width: 1535px)',
};
