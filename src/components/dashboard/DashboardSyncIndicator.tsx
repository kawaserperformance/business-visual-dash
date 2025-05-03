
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
        toast.success("تم استعادة الاتصال", {
          description: "يمكنك الآن مزامنة البيانات"
        });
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
  }, [offlineDetected]);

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
      toast.error("فشل في مزامنة البيانات");
    } finally {
      setIsRefreshing(false);
    }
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
      >
        <RefreshCw className={`h-3 w-3 ml-1 ${isRefreshing ? 'animate-spin' : ''}`} />
        {isRefreshing ? 'جاري المزامنة...' : 'مزامنة'}
      </Button>
    </div>
  );
}
