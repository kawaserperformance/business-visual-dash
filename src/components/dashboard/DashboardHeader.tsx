
import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { useResponsive } from "@/hooks/use-responsive";

interface DashboardHeaderProps {
  heading: string;
  subheading?: string;
  children?: React.ReactNode;
  loading?: boolean;
}

export function DashboardHeader({ 
  heading, 
  subheading, 
  children,
  loading = false
}: DashboardHeaderProps) {
  const { isMobile } = useResponsive();

  if (loading) {
    return (
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 border-b mb-6">
        <div className="flex items-center w-full sm:w-auto">
          <Skeleton className="h-8 w-40 sm:w-52" />
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0 w-full sm:w-auto justify-end">
          <Skeleton className="h-10 w-10 rounded-full" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="flex flex-col w-full">
        {/* Header title section */}
        <div className="px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{heading}</h1>
            {subheading && <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{subheading}</p>}
          </div>
        </div>
        
        {/* Navigation bar section */}
        {children && (
          <div className={`px-2 pb-2 pt-1 flex flex-wrap ${isMobile ? 'justify-between' : 'justify-start'} items-center`}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
