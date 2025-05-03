
import React, { Suspense, ReactNode, lazy, ComponentType, useState, useEffect } from 'react';
import { Skeleton } from './skeleton';
import { cn } from "@/lib/utils";

interface LazyLoadProps {
  component: () => Promise<{ default: ComponentType<any> }>;
  fallback?: ReactNode;
  props?: Record<string, any>;
  onLoad?: () => void;
}

export function LazyLoad({ component, fallback, props = {}, onLoad }: LazyLoadProps) {
  const LazyComponent = lazy(component);
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    if (loaded && onLoad) {
      onLoad();
    }
  }, [loaded, onLoad]);
  
  return (
    <Suspense fallback={fallback || <DefaultFallback />}>
      <LazyComponent 
        {...props} 
        onLoad={() => setLoaded(true)} 
      />
    </Suspense>
  );
}

function DefaultFallback() {
  return (
    <div className="w-full h-24 flex items-center justify-center">
      <Skeleton className="w-full h-12" />
    </div>
  );
}

export function withLazyLoading<P extends object>(
  Component: ComponentType<P>,
  loadingProps?: { height?: string | number, className?: string }
) {
  return function LazyLoadedComponent(props: P) {
    const [isLoaded, setIsLoaded] = useState(false);
    
    return (
      <>
        {!isLoaded && (
          <Skeleton 
            className={cn(
              "w-full", 
              loadingProps?.height ? `h-[${loadingProps.height}]` : "h-24",
              loadingProps?.className
            )} 
          />
        )}
        <div className={!isLoaded ? 'hidden' : undefined}>
          <Component {...props} onLoad={() => setIsLoaded(true)} />
        </div>
      </>
    );
  };
}
