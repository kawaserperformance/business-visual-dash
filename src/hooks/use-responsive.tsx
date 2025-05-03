
import * as React from "react";

// تعريف نقاط التوقف القياسية
export const breakpoints = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
};

type BreakpointKey = keyof typeof breakpoints;

/**
 * هوك مخصص للتعامل مع التصميمات المتجاوبة
 * يوفر وظائف لتحديد حجم الشاشة الحالي وتطبيق السلوكيات المختلفة لكل حجم
 */
export function useResponsive() {
  // تتبع حجم الشاشة الحالي
  const [windowSize, setWindowSize] = React.useState<{
    width: number | undefined;
    height: number | undefined;
  }>({
    width: undefined,
    height: undefined,
  });

  // تحميل حجم النافذة عند التهيئة وعند تغيير الحجم
  React.useEffect(() => {
    // التأكد من أننا في بيئة المتصفح
    if (typeof window === "undefined") return;
    
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
    
    // تعيين الحجم الأولي
    handleResize();
    
    // الاستماع لتغييرات الحجم
    window.addEventListener("resize", handleResize);
    
    // تنظيف المستمع عند إزالة المكون
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  
  // توفير دوال مساعدة للمقارنة مع نقاط التوقف
  const isLargerThan = (breakpoint: BreakpointKey): boolean => {
    if (!windowSize.width) return false;
    return windowSize.width >= breakpoints[breakpoint];
  };
  
  const isSmallerThan = (breakpoint: BreakpointKey): boolean => {
    if (!windowSize.width) return false;
    return windowSize.width < breakpoints[breakpoint];
  };
  
  const between = (minBreakpoint: BreakpointKey, maxBreakpoint: BreakpointKey): boolean => {
    if (!windowSize.width) return false;
    return windowSize.width >= breakpoints[minBreakpoint] && windowSize.width < breakpoints[maxBreakpoint];
  };
  
  // تحديد نقطة التوقف الحالية
  const currentBreakpoint = React.useMemo((): BreakpointKey => {
    if (!windowSize.width) return "md";
    
    if (windowSize.width < breakpoints.xs) return "xs";
    if (windowSize.width < breakpoints.sm) return "sm";
    if (windowSize.width < breakpoints.md) return "md";
    if (windowSize.width < breakpoints.lg) return "lg";
    if (windowSize.width < breakpoints.xl) return "xl";
    return "2xl";
  }, [windowSize.width]);
  
  // دالة مساعدة للحصول على قيمة بناءً على نقطة التوقف الحالية
  function getValueForBreakpoint<T>(values: Partial<Record<BreakpointKey, T>>, defaultValue: T): T {
    // البحث عن أكبر نقطة توقف متوافقة
    const keys: BreakpointKey[] = ["2xl", "xl", "lg", "md", "sm", "xs"];
    
    for (const key of keys) {
      if (values[key] !== undefined && isLargerThan(key)) {
        return values[key] as T;
      }
    }
    
    return defaultValue;
  }
  
  return {
    windowSize,
    breakpoints,
    isLargerThan,
    isSmallerThan,
    between,
    currentBreakpoint,
    isXs: currentBreakpoint === "xs",
    isSm: currentBreakpoint === "sm",
    isMd: currentBreakpoint === "md",
    isLg: currentBreakpoint === "lg",
    isXl: currentBreakpoint === "xl",
    is2xl: currentBreakpoint === "2xl",
    isMobile: isSmallerThan("md"),
    isTablet: between("md", "lg"),
    isDesktop: isLargerThan("lg"),
    getValueForBreakpoint,
  };
}
