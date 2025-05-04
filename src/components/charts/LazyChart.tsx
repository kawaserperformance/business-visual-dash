
import React, { lazy, Suspense, useState, useEffect } from 'react';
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
  const [loadedComponent, setLoadedComponent] = useState<React.ComponentType<any> | null>(null);

  // Use useEffect for component loading to ensure consistent hook usage
  useEffect(() => {
    let isMounted = true;
    
    // Reset error state when componentPath changes
    setHasError(false);
    
    // Import the component dynamically
    import(`../dashboard/${componentPath}`)
      .then((module) => {
        if (isMounted) {
          setLoadedComponent(() => module.default);
        }
      })
      .catch((error) => {
        console.error(`فشل في تحميل المكون: ${componentPath}`, error);
        if (isMounted) {
          setHasError(true);
          setLoadedComponent(null);
        }
      });
      
    return () => {
      isMounted = false;
    };
  }, [componentPath]);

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

  // Return a placeholder while loading
  if (!loadedComponent) {
    return fallback || (
      <div 
        className={`w-full rounded-lg flex items-center justify-center bg-muted/30 ${className}`} 
        style={{ height }}
      >
        <div className="text-center">
          <Loader className="h-6 w-6 mx-auto mb-2 animate-spin text-muted-foreground/60" />
          <p className="text-sm text-muted-foreground">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  // Render the loaded component with provided props
  const Component = loadedComponent;
  return (
    <div className={`w-full ${className}`}>
      <Component {...props} />
    </div>
  );
};
