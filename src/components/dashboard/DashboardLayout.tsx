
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
  const [mounted, setMounted] = useState(false);
  
  // تأكد من تنفيذ التغييرات في الشريط الجانبي فقط بعد تحميل الصفحة
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // تغيير حالة الشريط الجانبي بناءً على حجم الشاشة
  useEffect(() => {
    if (mounted) {
      // إغلاق الشريط الجانبي تلقائياً على الشاشات الصغيرة
      if (isMobile || isTablet) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    }
  }, [isMobile, isTablet, mounted]);

  // معالج النقر خارج الشريط الجانبي على الشاشات الصغيرة
  const handleOverlayClick = () => {
    if ((isMobile || isTablet) && sidebarOpen) {
      setSidebarOpen(false);
    }
  };
  
  return (
    <BusinessProvider>
      <div className="flex h-screen overflow-hidden">
        {/* Overlay to close sidebar on mobile */}
        {(isMobile || isTablet) && sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-10"
            onClick={handleOverlayClick}
            aria-hidden="true"
          />
        )}
        
        <DashboardSidebar open={sidebarOpen} />
        
        <div 
          className={cn(
            "flex-1 overflow-auto flex flex-col transition-all duration-300", 
            sidebarOpen ? (isMobile || isTablet) ? "mr-0" : "mr-64" : "mr-14"
          )}
        >
          <div className="p-2 md:p-4 lg:p-6 border-b sticky top-0 bg-background/90 backdrop-blur-sm z-10 flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              className="mr-2" 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={sidebarOpen ? "إغلاق القائمة" : "فتح القائمة"}
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">القائمة</span>
            </Button>
            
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
}

// استيراد المطلوب لـ cn
import { cn } from "@/lib/utils";
