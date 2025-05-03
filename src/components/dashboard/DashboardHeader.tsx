
import React from "react";
import { DashboardSyncIndicator } from "./DashboardSyncIndicator";
import UserProfileButton from "../auth/UserProfileButton";
import { useResponsive } from "@/hooks/use-responsive";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  heading: string;
  subheading?: string;
  children?: React.ReactNode;
  setSidebarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  sidebarOpen?: boolean;
  icon?: React.ReactNode; // إضافة خاصية الأيقونة
}

export function DashboardHeader({ heading, subheading, children, setSidebarOpen, sidebarOpen, icon }: DashboardHeaderProps) {
  const { isMobile, isTablet } = useResponsive();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b mb-6">
      <div className="flex items-center w-full sm:w-auto">
        {(isMobile || isTablet) && setSidebarOpen && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="mr-2 sm:hidden" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">القائمة</span>
          </Button>
        )}
        <div>
          <div className="flex items-center">
            {icon && <span className="mr-2">{icon}</span>}
            <h1 className="text-xl sm:text-2xl font-bold">{heading}</h1>
          </div>
          {subheading && <p className="text-muted-foreground text-sm mt-1">{subheading}</p>}
        </div>
      </div>
      <div className="flex items-center space-x-4 mt-4 sm:mt-0 w-full sm:w-auto justify-end">
        <DashboardSyncIndicator />
        <UserProfileButton />
        {children}
      </div>
    </div>
  );
}
