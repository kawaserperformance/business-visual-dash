
import React, { useState, useEffect, useCallback, memo } from "react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { ConnectionStatusIndicator } from "@/components/ui/connection-status-indicator";
import { useDebounce } from "@/hooks/useDebounce";

export const DashboardSyncIndicator = memo(function DashboardSyncIndicator() {
  const { 
    triggerSync, 
    isOnline, 
    hasPendingChanges, 
    lastSyncedAt, 
    refreshData 
  } = useBusinessContext();
  
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [syncStatus, setSyncStatus] = useState<"synced" | "pending" | "offline" | "stale" | "syncing">("synced");
  
  // استخدام useDebounce لتأخير التحديثات المتكررة لحالة المزامنة
  const debouncedHasPendingChanges = useDebounce(hasPendingChanges, 500);
  
  // Auto-retry sync when connection is lost - بمعدل أقل للتحسين
  useEffect(() => {
    let retryTimer: NodeJS.Timeout;
    
    // Only retry synchronization if offline, has pending changes, and retry count is less than 3
    if (!isOnline && debouncedHasPendingChanges && retryCount < 3) {
      retryTimer = setTimeout(() => {
        console.log("محاولة إعادة المزامنة تلقائيًا...", retryCount + 1);
        triggerSync();
        setRetryCount(retryCount + 1);
      }, 120000); // حاول كل دقيقتين بدلاً من كل دقيقة
    }
    
    // Reset retry counter when online
    if (isOnline) {
      setRetryCount(0);
    }
    
    return () => {
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [isOnline, debouncedHasPendingChanges, retryCount, triggerSync]);
  
  // تحسين الأداء من خلال استخدام useCallback لوظيفة تحديث حالة المزامنة
  const updateSyncStatus = useCallback(() => {
    if (!isOnline) {
      setSyncStatus("offline");
      return;
    }
    
    if (isRefreshing) {
      setSyncStatus("syncing");
      return;
    }
    
    if (debouncedHasPendingChanges) {
      setSyncStatus("pending");
      return;
    }
    
    if (lastSyncedAt) {
      const now = new Date();
      const diff = now.getTime() - lastSyncedAt.getTime();
      if (diff > 60 * 60 * 1000) {
        // If last sync was more than 1 hour ago
        setSyncStatus("stale");
        return;
      }
    }
    
    setSyncStatus("synced");
  }, [isOnline, isRefreshing, debouncedHasPendingChanges, lastSyncedAt]);
  
  // تطبيق تحديث حالة المزامنة
  useEffect(() => {
    updateSyncStatus();
  }, [updateSyncStatus]);

  const handleManualSync = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    setSyncStatus("syncing");
    
    try {
      if (isOnline) {
        await triggerSync();
        toast.success("تمت مزامنة البيانات بنجاح", {
          duration: 3000
        });
      } else {
        await refreshData();
        toast.info("تم تحديث البيانات المحلية", {
          duration: 3000
        });
      }
    } catch (error) {
      console.error("Error syncing data:", error);
      toast.error("فشل في مزامنة البيانات، يرجى المحاولة لاحقًا", {
        duration: 5000
      });
    } finally {
      setIsRefreshing(false);
    }
  }, [isRefreshing, isOnline, triggerSync, refreshData]);

  return (
    <div className="flex items-center gap-2">
      <ConnectionStatusIndicator
        isOnline={isOnline}
        hasPendingChanges={debouncedHasPendingChanges}
        lastSyncedAt={lastSyncedAt}
        syncStatus={syncStatus}
        onClick={handleManualSync}
      />
      
      {(debouncedHasPendingChanges || syncStatus === "stale") && (
        <Button
          size="sm"
          variant="ghost"
          className="h-8 px-2 text-muted-foreground"
          disabled={isRefreshing || !isOnline}
          onClick={handleManualSync}
        >
          <RefreshCw className={`h-3.5 w-3.5 ml-1 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span className="text-xs">مزامنة</span>
        </Button>
      )}
    </div>
  );
});
