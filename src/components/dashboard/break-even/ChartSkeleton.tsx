
import React from "react";
import { Loader, AlertCircle } from "lucide-react";

interface ChartSkeletonProps {
  height?: string;
  title?: string;
  className?: string;
  error?: boolean;
  errorMessage?: string;
  isRetrying?: boolean;
  onRetry?: () => void;
}

export const ChartSkeleton = ({ 
  height = "300px", 
  title = "", 
  className = "",
  error = false,
  errorMessage = "حدث خطأ أثناء تحميل البيانات",
  isRetrying = false,
  onRetry
}: ChartSkeletonProps) => (
  <div className={`animate-pulse space-y-2 w-full ${className}`}>
    {title && (
      <div className="h-6 bg-muted/50 rounded-md w-1/3"></div>
    )}
    <div 
      className="w-full rounded-lg bg-muted/30 flex items-center justify-center" 
      style={{ height }}
    >
      <div className="text-center">
        {error ? (
          <>
            <AlertCircle className="h-8 w-8 mx-auto mb-2 text-destructive/70" />
            <p className="text-sm text-muted-foreground">{errorMessage}</p>
            <p className="text-xs text-muted-foreground mt-1">تحقق من مدخلات البيانات وحاول مجدداً</p>
            
            {onRetry && (
              <button 
                onClick={onRetry} 
                className="mt-3 px-4 py-1 text-xs rounded-md bg-primary/20 hover:bg-primary/30 text-primary transition-colors"
                disabled={isRetrying}
              >
                {isRetrying ? (
                  <>
                    <Loader className="inline-block h-3 w-3 mr-1 animate-spin" />
                    جاري إعادة المحاولة...
                  </>
                ) : (
                  'إعادة المحاولة'
                )}
              </button>
            )}
          </>
        ) : (
          <>
            <Loader className="h-8 w-8 mx-auto mb-2 animate-spin text-muted-foreground/60" />
            <p className="text-sm text-muted-foreground">جاري تحميل البيانات...</p>
          </>
        )}
      </div>
    </div>
  </div>
);
