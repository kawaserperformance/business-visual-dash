
import React, { memo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface BusinessLoadingSkeletonProps {
  type?: "summary" | "form" | "default";
  count?: number;
}

// مكون هيكلي للتحميل يظهر أثناء جلب البيانات
export const BusinessLoadingSkeleton = memo(function BusinessLoadingSkeleton({ 
  type = "default", 
  count = 1 
}: BusinessLoadingSkeletonProps) {
  // هيكل تحميل للملخص
  if (type === "summary") {
    return (
      <div className="space-y-6 animate-fade-in">
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-60" />
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-20 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-56" />
                <Skeleton className="h-4 w-48" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-36" />
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-48" />
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Skeleton className="h-24 md:h-36" />
                <Skeleton className="h-24 md:h-36" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  // هيكل تحميل للنماذج
  if (type === "form") {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64 mx-auto" />
        <div className="space-y-4">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-10 w-full" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  // هيكل تحميل افتراضي
  return (
    <div className="space-y-6 p-6">
      <Skeleton className="h-8 w-64 mx-auto" />
      <div className="space-y-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    </div>
  );
});
