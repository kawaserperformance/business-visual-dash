
import React, { Suspense, ReactNode, lazy, ComponentType, useState, useEffect } from 'react';
import { Skeleton } from './skeleton';
import { cn } from "@/lib/utils";

interface LazyLoadProps {
  component: () => Promise<{ default: ComponentType<any> }>;
  fallback?: ReactNode;
  props?: Record<string, any>;
  onLoad?: () => void;
  className?: string;
  height?: string | number;
}

export function LazyLoad({ 
  component, 
  fallback, 
  props = {}, 
  onLoad,
  className,
  height 
}: LazyLoadProps) {
  const LazyComponent = lazy(component);
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    if (loaded && onLoad) {
      onLoad();
    }
  }, [loaded, onLoad]);
  
  return (
    <Suspense fallback={fallback || <DefaultFallback className={className} height={height} />}>
      <LazyComponent 
        {...props} 
        onLoad={() => setLoaded(true)} 
      />
    </Suspense>
  );
}

function DefaultFallback({ className, height }: { className?: string, height?: string | number }) {
  return (
    <div className={cn("w-full flex items-center justify-center", className)} 
         style={{ height: height || '24rem' }}>
      <Skeleton className="w-full h-full rounded-md" />
    </div>
  );
}

export function withLazyLoading<P extends object>(
  Component: ComponentType<P>,
  loadingProps?: { height?: string | number, className?: string }
) {
  return function LazyLoadedComponent(props: P & { onLoad?: () => void }) {
    const [isLoaded, setIsLoaded] = useState(false);
    const { onLoad, ...restProps } = props;
    
    const handleLoad = () => {
      setIsLoaded(true);
      if (onLoad) onLoad();
    };
    
    return (
      <>
        {!isLoaded && (
          <Skeleton 
            className={cn(
              "w-full", 
              loadingProps?.height ? `h-[${loadingProps.height}]` : "h-60",
              loadingProps?.className
            )} 
          />
        )}
        <div className={!isLoaded ? 'hidden' : undefined}>
          <Component {...(restProps as P)} onLoad={handleLoad} />
        </div>
      </>
    );
  };
}

// إضافة مكون مخصص للتحميل
export const ChartSkeleton: React.FC<{ height?: string | number, className?: string }> = ({ 
  height = '300px',
  className = ''
}) => {
  return (
    <div className={cn("w-full rounded-lg overflow-hidden", className)} style={{ height }}>
      <div className="h-full w-full bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-700 animate-pulse">
        <div className="h-full w-full flex items-center justify-center">
          <svg 
            className="w-12 h-12 text-gray-300 dark:text-gray-600" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24"
          >
            <circle 
              className="opacity-25" 
              cx="12" 
              cy="12" 
              r="10" 
              stroke="currentColor" 
              strokeWidth="4"
            ></circle>
            <path 
              className="opacity-75" 
              fill="currentColor" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
};

// مكون متقدم للتخطيطات والجداول
export const DataGridSkeleton: React.FC<{ rows?: number, columns?: number }> = ({ 
  rows = 5, 
  columns = 4 
}) => {
  return (
    <div className="w-full space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-8" />
        ))}
      </div>
      
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {Array.from({ length: columns }).map((_, j) => (
            <Skeleton key={j} className="h-6" />
          ))}
        </div>
      ))}
    </div>
  );
};
