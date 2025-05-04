
import React, { useState, Suspense, lazy, ComponentType } from 'react';
import { Loader } from 'lucide-react';

interface LazyChartProps {
  componentPath: string;
  props: Record<string, any>;
  height?: string;
  className?: string;
  fallback?: React.ReactNode;
}

export const LazyChart = ({
  componentPath,
  props,
  height = "300px",
  className = "",
  fallback
}: LazyChartProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // استخدام lazy لتحميل المكون ديناميكيًا عند الحاجة فقط
  const DynamicChart = lazy(() => {
    return import(`../${componentPath}`)
      .then(module => {
        setIsLoaded(true);
        return module;
      })
      .catch(error => {
        console.error(`فشل في تحميل المكون: ${componentPath}`, error);
        setHasError(true);
        // إرجاع مكون خطأ بسيط
        return { default: (props: any) => <ChartError /> };
      });
  });

  // مكون التحميل الافتراضي
  const DefaultLoader = (
    <div 
      className={`w-full flex items-center justify-center bg-muted/20 rounded-lg animate-pulse ${className}`} 
      style={{ height }}
    >
      <div className="text-center">
        <Loader className="h-8 w-8 mx-auto mb-2 animate-spin text-muted-foreground" />
        <p className="text-sm text-muted-foreground">جاري تحميل المخطط...</p>
      </div>
    </div>
  );

  // مكون الخطأ
  const ChartError = () => (
    <div 
      className={`w-full flex items-center justify-center bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg ${className}`}
      style={{ height }}
    >
      <div className="text-center p-4">
        <p className="font-medium text-red-600 dark:text-red-400">حدث خطأ أثناء تحميل المخطط</p>
        <button 
          className="mt-2 text-sm text-blue-600 dark:text-blue-400 underline"
          onClick={() => window.location.reload()}
        >
          إعادة تحميل الصفحة
        </button>
      </div>
    </div>
  );

  return (
    <Suspense fallback={fallback || DefaultLoader}>
      <DynamicChart {...props} />
    </Suspense>
  );
};

// مكون مساعد لتحميل المخططات مع إدارة الأداء
export const PerformanceChart = <P extends object>({
  component: Component,
  props,
  height = "300px",
  className = "",
  onLoad
}: {
  component: ComponentType<P>;
  props: P;
  height?: string;
  className?: string;
  onLoad?: () => void;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  
  // استخدام Intersection Observer لتحميل المخطط فقط عندما يكون مرئيًا
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
          if (onLoad) {
            // استدعاء onLoad بعد تأخير قصير للسماح للمكون بالتحميل
            setTimeout(onLoad, 100);
          }
        }
      },
      { threshold: 0.1 }
    );
    
    const container = document.getElementById('chart-container');
    if (container) {
      observer.observe(container);
    }
    
    return () => {
      observer.disconnect();
    };
  }, [onLoad]);
  
  return (
    <div 
      id="chart-container"
      className={className}
      style={{ height, minHeight: height }}
    >
      {isVisible ? (
        <Component {...props} />
      ) : (
        <div 
          className="w-full h-full flex items-center justify-center bg-muted/20 rounded-lg"
        >
          <div className="text-center">
            <p className="text-sm text-muted-foreground">جاري تحميل المخطط...</p>
          </div>
        </div>
      )}
    </div>
  );
};
