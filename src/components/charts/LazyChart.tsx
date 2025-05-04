
import React, { useState, Suspense, lazy, ComponentType } from 'react';
import { Loader } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface LazyChartProps {
  componentPath: string;
  props: Record<string, any>;
  height?: string;
  className?: string;
  fallback?: React.ReactNode;
}

/**
 * مكون LazyChart محسّن لتحميل المخططات بكفاءة
 * يدعم المكون التحميل الكسول للملفات وإظهار حالة التحميل
 */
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
    // تحديد المسار الصحيح للمكون استنادًا إلى componentPath
    // سيدعم هذا كلاً من المسارات المباشرة والمسارات ذات المكونات الفرعية
    let importPath;
    
    // التعامل مع المسارات التي تحتوي على مجلدات فرعية
    if (componentPath.includes('/')) {
      importPath = `../dashboard/${componentPath}`;
    } else {
      // المسار التقليدي (المكون مباشرة في مجلد dashboard)
      importPath = `../dashboard/${componentPath}`;
    }
    
    return import(importPath)
      .then(module => {
        setIsLoaded(true);
        // استخدم آخر جزء من المسار كاسم للمكون
        const componentName = componentPath.split('/').pop() || '';
        
        if (!module[componentName]) {
          console.error(`المكون ${componentName} غير موجود في ${importPath}`);
          setHasError(true);
          return { default: (props: any) => <ChartError /> };
        }
        
        return { default: module[componentName] };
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
    <div className={className}>
      <Suspense fallback={fallback || DefaultLoader}>
        <DynamicChart {...props} />
      </Suspense>
    </div>
  );
};

/**
 * مكون مساعد لتحميل المخططات مع إدارة الأداء
 * يستخدم IntersectionObserver لتحميل المكون فقط عند ظهوره في الشاشة
 */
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
        <Skeleton className="w-full h-full rounded-lg">
          <div className="flex items-center justify-center h-full">
            <p className="text-sm text-muted-foreground">جاري تحميل المخطط...</p>
          </div>
        </Skeleton>
      )}
    </div>
  );
};

/**
 * مكون ChartSkeleton محسّن لعرض هيكل تحميل للمخططات
 * يدعم أحجامًا مختلفة ويظهر أيضًا عنوان المخطط
 */
export const ChartSkeleton = ({ 
  height = "300px", 
  width = "100%", 
  hasTitle = true,
  titleWidth = "33%",
  className = ""
}: { 
  height?: string; 
  width?: string; 
  hasTitle?: boolean;
  titleWidth?: string;
  className?: string;
}) => (
  <div className={`animate-pulse space-y-2 ${className}`} style={{ width }}>
    {hasTitle && (
      <Skeleton className="h-6 w-1/3" style={{ width: titleWidth }} />
    )}
    <Skeleton
      className="rounded-lg"
      style={{ height, width }}
    >
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Loader className="h-8 w-8 mx-auto mb-2 animate-spin text-muted-foreground/30" />
          <p className="text-sm text-muted-foreground/50">جاري تحميل البيانات...</p>
        </div>
      </div>
    </Skeleton>
  </div>
);
