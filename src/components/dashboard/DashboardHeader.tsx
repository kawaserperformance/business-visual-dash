
import React from "react";
import { DashboardSyncIndicator } from "./DashboardSyncIndicator";
import UserProfileButton from "../auth/UserProfileButton";
import { useResponsive } from "@/hooks/use-responsive";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

interface DashboardHeaderProps {
  heading: string;
  subheading?: string;
  children?: React.ReactNode;
  setSidebarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  sidebarOpen?: boolean;
  icon?: React.ReactNode;
  loading?: boolean;
}

export function DashboardHeader({ 
  heading, 
  subheading, 
  children, 
  setSidebarOpen, 
  sidebarOpen, 
  icon,
  loading = false
}: DashboardHeaderProps) {
  const { isMobile, isTablet } = useResponsive();

  if (loading) {
    return (
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b mb-6">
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
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 sm:pb-4 border-b mb-4 sm:mb-6">
      <div className="flex items-center w-full sm:w-auto">
        {(isMobile || isTablet) && setSidebarOpen && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="mr-2 sm:mr-3 -ml-2" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">القائمة</span>
          </Button>
        )}
        <div>
          <div className="flex items-center">
            {icon && <span className="mr-2 text-primary">{icon}</span>}
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">{heading}</h1>
          </div>
          {subheading && <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{subheading}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-4 mt-3 sm:mt-0 w-full sm:w-auto justify-end">
        <DashboardSyncIndicator />
        <UserProfileButton />
        {children}
      </div>
    </div>
  );
}
