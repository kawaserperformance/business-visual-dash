
import React, { useState, useEffect, useCallback, memo } from "react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { ConnectionStatusIndicator } from "@/components/ui/connection-status-indicator";
import { useDebounce } from "@/hooks/useDebounce";

/**
 * مكون محسن لعرض حالة المزامنة مع تقليل عدد عمليات التحديث
 */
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
  
  // استخدام useDebounce لتأخير التحديثات المتكررة لحالة المزامنة - زيادة وقت التأخير
  const debouncedHasPendingChanges = useDebounce(hasPendingChanges, 2000); // زيادة من 500 إلى 2000
  
  // تحسين آلية إعادة المحاولة التلقائية للمزامنة
  useEffect(() => {
    let retryTimer: NodeJS.Timeout;
    
    // محاولة المزامنة فقط إذا كان هناك تغييرات معلقة وفشلت المحاولات السابقة
    if (!isOnline && debouncedHasPendingChanges && retryCount < 3) {
      retryTimer = setTimeout(() => {
        console.log("محاولة إعادة المزامنة تلقائيًا...", retryCount + 1);
        triggerSync();
        setRetryCount(prevCount => prevCount + 1);
      }, 300000); // زيادة من دقيقتين إلى 5 دقائق (300000) لتقليل الطلبات غير الضرورية
    }
    
    // إعادة ضبط العداد عند الاتصال
    if (isOnline) {
      setRetryCount(0);
    }
    
    return () => {
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [isOnline, debouncedHasPendingChanges, retryCount, triggerSync]);
  
  // استخدام useCallback لتحسين الأداء وتجنب إعادة الإنشاء غير الضرورية للدالة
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
      // زيادة الفترة الزمنية قبل اعتبار البيانات قديمة
      if (diff > 120 * 60 * 1000) { // زيادة من ساعة إلى ساعتين
        setSyncStatus("stale");
        return;
      }
    }
    
    setSyncStatus("synced");
  }, [isOnline, isRefreshing, debouncedHasPendingChanges, lastSyncedAt]);
  
  // تطبيق تحديث حالة المزامنة مع تقليل عدد عمليات التحديث
  useEffect(() => {
    const updateTimer = setTimeout(() => {
      updateSyncStatus();
    }, 500); // إضافة تأخير لمنع التحديثات المتكررة
    
    return () => clearTimeout(updateTimer);
  }, [updateSyncStatus]);

  // تحسين معالج المزامنة اليدوية مع تحسين إدارة الحالة
  const handleManualSync = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    setSyncStatus("syncing");
    
    try {
      if (isOnline) {
        await triggerSync();
        toast.success("تمت مزامنة البيانات بنجاح", {
          duration: 3000,
          id: "sync-success" // إضافة معرف لمنع تكرار الإشعارات
        });
      } else {
        await refreshData();
        toast.info("تم تحديث البيانات المحلية", {
          duration: 3000,
          id: "local-update" // إضافة معرف لمنع تكرار الإشعارات
        });
      }
    } catch (error) {
      console.error("Error syncing data:", error);
      toast.error("فشل في مزامنة البيانات، يرجى المحاولة لاحقًا", {
        duration: 5000,
        id: "sync-error" // إضافة معرف لمنع تكرار الإشعارات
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
