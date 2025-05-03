
import React, { ReactNode, useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardSyncIndicator } from "@/components/dashboard/DashboardSyncIndicator";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { useResponsive } from "@/hooks/use-responsive";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { isMobile, isTablet } = useResponsive();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // تغيير حالة الشريط الجانبي بناءً على حجم الشاشة
  useEffect(() => {
    // إغلاق الشريط الجانبي تلقائياً على الشاشات الصغيرة
    if (isMobile || isTablet) {
      setSidebarOpen(false);
    } else {
      setSidebarOpen(true);
    }
  }, [isMobile, isTablet]);
  
  return (
    <BusinessProvider>
      <div className="flex h-screen overflow-hidden">
        <DashboardSidebar open={sidebarOpen} />
        <div className="flex-1 overflow-auto flex flex-col">
          <div className="p-2 md:p-4 lg:p-6 border-b sticky top-0 bg-background/90 backdrop-blur-sm z-10">
            {(isMobile || isTablet) && (
              <Button 
                variant="ghost" 
                size="icon" 
                className="mr-2" 
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">القائمة</span>
              </Button>
            )}
            <DashboardSyncIndicator />
          </div>
          <div className="relative container py-4 md:py-6 flex-1">
            {children}
          </div>
          <DashboardFooter />
        </div>
      </div>
    </BusinessProvider>
  );
};
