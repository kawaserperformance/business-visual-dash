
import React, { ReactNode, useState, useEffect } from "react";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { DashboardSyncIndicator } from "@/components/dashboard/DashboardSyncIndicator";
import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { useResponsive } from "@/hooks/use-responsive";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { NewSidebar } from "@/components/dashboard/NewSidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { isMobile } = useResponsive();
  const [mounted, setMounted] = useState(false);
  const [contentLoading, setContentLoading] = useState(true);
  
  // Ensure changes are only applied after the page loads
  useEffect(() => {
    setMounted(true);
    // Simulate content loading time
    const timer = setTimeout(() => setContentLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <BusinessProvider>
      <SidebarProvider defaultOpen={!isMobile}>
        <div className="flex h-screen w-full overflow-hidden bg-gray-50 dark:bg-gray-900">
          <NewSidebar />
          
          <SidebarInset>
            <div className="p-2 md:p-4 border-b sticky top-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm z-10 flex items-center justify-between">
              <div className="flex items-center">
                <SidebarTrigger className="mr-2" />
              </div>
              
              <DashboardSyncIndicator />
            </div>
            
            <div className="relative container py-3 md:py-4 lg:py-6 flex-1 overflow-auto">
              {contentLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-8 w-2/3" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Skeleton className="h-64 md:h-80" />
                    <div className="space-y-4">
                      <Skeleton className="h-24" />
                      <Skeleton className="h-24" />
                      <Skeleton className="h-24" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="animate-fade-in">
                  {children}
                </div>
              )}
            </div>
            
            <DashboardFooter />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </BusinessProvider>
  );
}
