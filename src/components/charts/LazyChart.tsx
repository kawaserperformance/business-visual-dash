
import React, { lazy, Suspense, useState } from 'react';
import { Loader } from 'lucide-react';

interface LazyChartProps {
  componentPath: string;
  props: any;
  height?: string;
  fallback?: React.ReactNode;
  className?: string;
}

export const LazyChart: React.FC<LazyChartProps> = ({ 
  componentPath, 
  props, 
  height = "300px", 
  fallback,
  className = ""
}) => {
  const [hasError, setHasError] = useState(false);

  // Correctly construct the path to the component
  // All chart components should be in the dashboard directory
  const Component = lazy(() => {
    return import(`../dashboard/${componentPath}`)
      .then((module) => {
        // Reset error state on successful load
        setHasError(false);
        return module;
      })
      .catch((error) => {
        console.error(`فشل في تحميل المكون: ${componentPath}`, error);
        setHasError(true);
        // Return a minimal component that won't break the UI
        return { default: () => <div>Error loading chart</div> };
      });
  });

  if (hasError) {
    return (
      <div 
        className={`w-full rounded-lg flex items-center justify-center border border-red-200 bg-red-50/50 ${className}`} 
        style={{ height }}
      >
        <div className="text-center p-4">
          <p className="text-red-500 font-medium">
            خطأ في تحميل المخطط البياني
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            يرجى تحديث الصفحة للمحاولة مرة أخرى
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <Suspense fallback={fallback || (
        <div 
          className="w-full rounded-lg flex items-center justify-center bg-muted/30" 
          style={{ height }}
        >
          <div className="text-center">
            <Loader className="h-6 w-6 mx-auto mb-2 animate-spin text-muted-foreground/60" />
            <p className="text-sm text-muted-foreground">جاري تحميل البيانات...</p>
          </div>
        </div>
      )}>
        <Component {...props} />
      </Suspense>
    </div>
  );
};
