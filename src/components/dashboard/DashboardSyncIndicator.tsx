
import React, { useState, useEffect } from "react";
import { SyncStatusIndicator } from "@/components/dashboard/SyncStatusIndicator";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";

export function DashboardSyncIndicator() {
  const { triggerSync, isOnline, hasPendingChanges, lastSyncedAt, refreshData } = useBusinessContext();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [offlineDetected, setOfflineDetected] = useState(!navigator.onLine);

  // Monitor network status
  useEffect(() => {
    const handleOnline = () => {
      if (offlineDetected) {
        setOfflineDetected(false);
        if (hasPendingChanges) {
          toast.info("تم استعادة الاتصال", {
            description: "جاري مزامنة التغييرات المعلقة..."
          });
          setTimeout(() => triggerSync(), 1000);
        } else {
          toast.success("تم استعادة الاتصال", {
            description: "يمكنك الآن مزامنة البيانات"
          });
        }
      }
    };
    
    const handleOffline = () => {
      setOfflineDetected(true);
      toast.warning("انقطع الاتصال بالإنترنت", {
        description: "سيتم حفظ التغييرات محلياً حتى استعادة الاتصال"
      });
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [offlineDetected, hasPendingChanges, triggerSync]);

  const handleManualSync = async () => {
    setIsRefreshing(true);
    
    try {
      if (isOnline) {
        await triggerSync();
        toast.success("تمت مزامنة البيانات بنجاح");
      } else {
        await refreshData();
        toast.info("تم تحديث البيانات المحلية");
      }
    } catch (error) {
      console.error("Error syncing data:", error);
      toast.error("فشل في مزامنة البيانات، يرجى المحاولة لاحقًا");
    } finally {
      setIsRefreshing(false);
    }
  };

  // وقت المزامنة الأخيرة بتنسيق صديق للمستخدم
  const getLastSyncedText = () => {
    if (!lastSyncedAt) return "لم تتم مزامنة البيانات بعد";
    
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - lastSyncedAt.getTime()) / 60000);
    
    if (diffInMinutes < 1) return "قبل أقل من دقيقة";
    if (diffInMinutes < 60) return `قبل ${diffInMinutes} دقيقة`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `قبل ${diffInHours} ساعة`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `قبل ${diffInDays} يوم`;
  };

  return (
    <div className="flex items-center gap-3">
      <SyncStatusIndicator />
      <Button 
        variant="ghost" 
        size="sm"
        onClick={handleManualSync}
        disabled={isRefreshing}
        className={`text-xs ${isRefreshing ? 'opacity-70' : ''}`}
        title={lastSyncedAt ? `آخر مزامنة: ${getLastSyncedText()}` : 'مزامنة البيانات'}
      >
        <RefreshCw className={`h-3 w-3 ml-1 ${isRefreshing ? 'animate-spin' : ''}`} />
        {isRefreshing ? 'جاري المزامنة...' : 'مزامنة'}
      </Button>
    </div>
  );
}
