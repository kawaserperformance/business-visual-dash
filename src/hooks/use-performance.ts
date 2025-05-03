
import { useState, useEffect } from 'react';

interface PerformanceMetrics {
  loadTime: number;
  fpTime: number | null;
  lcpTime: number | null;
  fidTime: number | null;
  clsValue: number | null;
  resources: {
    js: number;
    css: number;
    img: number;
    other: number;
    total: number;
  };
  isPerformant: boolean;
}

export const usePerformance = (): PerformanceMetrics => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    loadTime: 0,
    fpTime: null,
    lcpTime: null,
    fidTime: null,
    clsValue: null,
    resources: {
      js: 0,
      css: 0,
      img: 0,
      other: 0,
      total: 0
    },
    isPerformant: true
  });

  useEffect(() => {
    // قياس وقت التحميل الأساسي
    const loadTime = window.performance.timing.domContentLoadedEventEnd - 
                     window.performance.timing.navigationStart;
    
    // تحليل موارد الصفحة
    const resources = {
      js: 0,
      css: 0,
      img: 0,
      other: 0,
      total: 0
    };
    
    // تحليل موارد الصفحة وتصنيفها
    const entries = window.performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    entries.forEach(entry => {
      resources.total++;
      
      if (entry.name.endsWith('.js')) {
        resources.js++;
      } else if (entry.name.endsWith('.css')) {
        resources.css++;
      } else if (/\.(jpe?g|png|gif|svg|webp)$/i.test(entry.name)) {
        resources.img++;
      } else {
        resources.other++;
      }
    });

    // تحديث القياسات الأساسية
    setMetrics(prev => ({
      ...prev,
      loadTime,
      resources,
      isPerformant: loadTime < 2000 // اعتبار الصفحة سريعة إذا تم تحميلها في أقل من 2 ثانية
    }));
    
    // قياس First Paint و Largest Contentful Paint
    if ('PerformanceObserver' in window) {
      // Largest Contentful Paint
      try {
        const lcpObserver = new PerformanceObserver((entryList) => {
          const entries = entryList.getEntries();
          const lastEntry = entries[entries.length - 1] as any;
          setMetrics(prev => ({
            ...prev,
            lcpTime: lastEntry.startTime,
            isPerformant: prev.isPerformant && lastEntry.startTime < 2500
          }));
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
      } catch (e) {
        console.log('LCP not supported');
      }
      
      // First Input Delay
      try {
        const fidObserver = new PerformanceObserver((entryList) => {
          const firstInput = entryList.getEntries()[0] as any;
          setMetrics(prev => ({
            ...prev,
            fidTime: firstInput.processingStart - firstInput.startTime,
            isPerformant: prev.isPerformant && 
                        (firstInput.processingStart - firstInput.startTime) < 100
          }));
        });
        fidObserver.observe({ type: 'first-input', buffered: true });
      } catch (e) {
        console.log('FID not supported');
      }
      
      // Cumulative Layout Shift
      try {
        const clsObserver = new PerformanceObserver((entryList) => {
          let clsValue = 0;
          entryList.getEntries().forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsValue += entry.value;
            }
          });
          setMetrics(prev => ({
            ...prev,
            clsValue,
            isPerformant: prev.isPerformant && clsValue < 0.1
          }));
        });
        clsObserver.observe({ type: 'layout-shift', buffered: true });
      } catch (e) {
        console.log('CLS not supported');
      }
    }
  }, []);

  return metrics;
};

// خطاف لمراقبة أوقات تحميل المكونات
export const useComponentLoadTime = (componentName: string) => {
  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const loadTime = performance.now() - startTime;
      if (loadTime > 300) {
        // تسجيل المكونات التي تستغرق وقتاً طويلاً للتحميل
        console.warn(`${componentName} took ${loadTime.toFixed(1)}ms to render. Consider optimizing.`);
      }
    };
  }, [componentName]);
};
