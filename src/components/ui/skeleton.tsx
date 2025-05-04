
import { cn } from "@/lib/utils"

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
  loading?: boolean;
  variant?: "default" | "card" | "text" | "circular";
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

function SkeletonCard({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <Skeleton 
      variant="card"
      className={cn("w-full p-6", className)}
      {...props}
    >
      <div className="space-y-4">
        <SkeletonText lines={1} className="w-2/5 h-6" />
        <SkeletonText lines={3} />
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

export { 
  Skeleton,
  SkeletonAvatar,
  SkeletonText,
  SkeletonCard,
  SkeletonButton
}
