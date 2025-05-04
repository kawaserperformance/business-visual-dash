
import { cn } from "@/lib/utils"
import React from "react";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
  loading?: boolean;
  variant?: "default" | "card" | "text" | "circular" | "chart";
}

function Skeleton({
  className,
  children,
  loading = true,
  variant = "default",
  ...props
}: SkeletonProps) {
  // إذا لم يكن في وضع التحميل، أظهر المحتوى الفعلي
  if (!loading && children) {
    return <>{children}</>;
  }
  
  // تحديد الفئات بناءً على النوع
  const variantClasses = {
    default: "rounded-md",
    card: "rounded-xl",
    text: "h-4 w-full rounded",
    circular: "rounded-full",
    chart: "rounded-xl h-64"
  };
  
  return (
    <div
      className={cn(
        "animate-pulse bg-muted/80",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  )
}

// مكونات إضافية متخصصة تستخدم مكون Skeleton الأساسي
function SkeletonAvatar({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Skeleton 
      variant="circular"
      className={cn("h-12 w-12", className)}
      {...props}
    />
  )
}

function SkeletonText({ 
  className, 
  lines = 1,
  ...props 
}: React.HTMLAttributes<HTMLDivElement> & { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton 
          key={i}
          variant="text"
          className={cn(
            "h-4",
            i === lines - 1 && lines > 1 ? "w-4/5" : "w-full",
            className
          )}
          {...props}
        />
      ))}
    </div>
  )
}

function SkeletonCard({ className, contentLines = 3, ...props }: React.HTMLAttributes<HTMLDivElement> & { contentLines?: number }) {
  return (
    <Skeleton 
      variant="card"
      className={cn("w-full p-6", className)}
      {...props}
    >
      <div className="space-y-4">
        <SkeletonText lines={1} className="w-2/5 h-6" />
        <SkeletonText lines={contentLines} />
        <Skeleton className="h-10 w-28" />
      </div>
    </Skeleton>
  )
}

function SkeletonButton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Skeleton 
      className={cn("h-10 w-20 rounded-md", className)}
      {...props}
    />
  )
}

function SkeletonChart({ className, height = "16rem", ...props }: React.HTMLAttributes<HTMLDivElement> & { height?: string | number }) {
  return (
    <Skeleton 
      variant="chart"
      className={cn("w-full", className)}
      style={{ height }}
      {...props}
    />
  )
}

function SkeletonTable({ rows = 5, columns = 4, className, ...props }: React.HTMLAttributes<HTMLDivElement> & { rows?: number, columns?: number }) {
  return (
    <div className={cn("w-full space-y-3", className)} {...props}>
      <div className="flex space-x-3">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-8 flex-1" />
        ))}
      </div>
      
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex space-x-3">
          {Array.from({ length: columns }).map((_, j) => (
            <Skeleton key={j} className="h-6 flex-1" />
          ))}
        </div>
      ))}
    </div>
  )
}

export { 
  Skeleton,
  SkeletonAvatar,
  SkeletonText,
  SkeletonCard,
  SkeletonButton,
  SkeletonChart,
  SkeletonTable
}
