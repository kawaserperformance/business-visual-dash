
import React, { memo } from "react";
import { Skeleton, SkeletonCard, SkeletonText } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface BusinessLoadingSkeletonProps {
  type?: "summary" | "form" | "default" | "charts";
  count?: number;
  className?: string;
}

// مكون هيكلي للتحميل يظهر أثناء جلب البيانات
export const BusinessLoadingSkeleton = memo(function BusinessLoadingSkeleton({ 
  type = "default", 
  count = 1,
  className = ""
}: BusinessLoadingSkeletonProps) {
  // هيكل تحميل لصفحة تحليلات المخططات
  if (type === "charts") {
    return (
      <div className={`space-y-6 animate-fade-in ${className}`}>
        {/* رأس الصفحة */}
        <div className="space-y-2">
          <Skeleton className="h-10 w-60 mb-2" />
          <Skeleton className="h-4 w-full max-w-xl" />
        </div>
        
        {/* مخطط رئيسي */}
        <Card className="overflow-hidden">
          <CardHeader>
            <Skeleton className="h-6 w-48" />
          </CardHeader>
          <CardContent className="p-0">
            <Skeleton className="h-[350px] w-full" />
          </CardContent>
          <div className="px-6 py-3 border-t bg-muted/10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-1">
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-5 w-full" />
                </div>
              ))}
            </div>
          </div>
        </Card>
        
        {/* مخطط ثانوي */}
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-36" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1 space-y-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
              <div className="md:col-span-2">
                <Skeleton className="h-[150px] md:h-[220px] w-full" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* مخططات صغيرة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 2 }).map((_, i) => (
            <Card key={i} className={i === 0 ? 'md:col-span-2' : ''}>
              <CardHeader>
                <Skeleton className="h-6 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-[160px] w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* مخططات إضافية */}
        <div className="space-y-6">
          {Array.from({ length: 2 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-44" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-[200px] w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }
  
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

// مكونات مساعدة للتحميل
export const ChartGridSkeleton = memo(function ChartGridSkeleton({
  count = 3,
  cols = 3
}: {
  count?: number;
  cols?: number;
}) {
  return (
    <div className={`grid grid-cols-1 ${cols === 3 ? 'md:grid-cols-3' : cols === 2 ? 'md:grid-cols-2' : ''} gap-6`}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} className="h-[200px]" />
      ))}
    </div>
  );
});

export const DataTableSkeleton = memo(function DataTableSkeleton({
  rows = 5,
  columns = 4
}: {
  rows?: number;
  columns?: number;
}) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-9 w-32" />
      </div>
      
      <div className="border rounded-md">
        <div className="border-b bg-muted/30 p-2">
          <div className="grid grid-cols-5 gap-4">
            {Array.from({ length: columns }).map((_, i) => (
              <Skeleton key={i} className="h-4 w-full" />
            ))}
          </div>
        </div>
        
        <div>
          {Array.from({ length: rows }).map((_, i) => (
            <div key={i} className={`p-2 ${i % 2 === 0 ? 'bg-muted/10' : ''}`}>
              <div className="grid grid-cols-5 gap-4">
                {Array.from({ length: columns }).map((_, j) => (
                  <Skeleton key={j} className="h-4 w-full" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-between">
        <SkeletonText className="h-4 w-32" />
        <div className="flex gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-8 w-8 rounded-md" />
          ))}
        </div>
      </div>
    </div>
  );
});
