
import React, { ReactNode, useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardSyncIndicator } from "@/components/dashboard/DashboardSyncIndicator";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { DashboardFooter } from "@/components/dashboard/DashboardFooter";
import { useResponsive } from "@/hooks/use-responsive";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { isMobile, isTablet } = useResponsive();
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [mounted, setMounted] = useState(false);
  const [contentLoading, setContentLoading] = useState(true);
  
  // تأكد من تنفيذ التغييرات في الشريط الجانبي فقط بعد تحميل الصفحة
  useEffect(() => {
    setMounted(true);
    // محاكاة وقت تحميل المحتوى
    const timer = setTimeout(() => setContentLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);
  
  // تغيير حالة الشريط الجانبي بناءً على حجم الشاشة
  useEffect(() => {
    if (mounted) {
      // إغلاق الشريط الجانبي تلقائياً على الشاشات الصغيرة
      setSidebarOpen(!isMobile && !isTablet);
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
      <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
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
            sidebarOpen ? (isMobile || isTablet) ? "mr-0" : "mr-64" : "mr-0 md:mr-14"
          )}
        >
          <div className="p-2 md:p-4 border-b sticky top-0 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm z-10 flex items-center justify-between">
            <div className="flex items-center">
              <Button 
                variant="ghost" 
                size="icon" 
                className="mr-2" 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label={sidebarOpen ? "إغلاق القائمة" : "فتح القائمة"}
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                <span className="sr-only">القائمة</span>
              </Button>
            </div>
            
            <DashboardSyncIndicator />
          </div>
          
          <div className="relative container py-3 md:py-4 lg:py-6 flex-1">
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
        </div>
      </div>
    </BusinessProvider>
  );
}

// استيراد المطلوب لـ cn
import { cn } from "@/lib/utils";

