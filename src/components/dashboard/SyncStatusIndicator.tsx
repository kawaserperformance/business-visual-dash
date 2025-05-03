
import React, { useState, useEffect } from "react";
import { Cloud, CloudOff, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useBusinessContext } from "@/contexts/BusinessContext";

export function SyncStatusIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSynced, setLastSynced] = useState<string | null>(
    localStorage.getItem("business_info_last_synced")
  );
  const { triggerSync } = useBusinessContext();

  // Update online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Listen for changes to the last synced timestamp
  useEffect(() => {
    const checkLastSynced = () => {
      const newLastSynced = localStorage.getItem("business_info_last_synced");
      if (newLastSynced !== lastSynced) {
        setLastSynced(newLastSynced);
      }
    };

    // Check every 10 seconds
    const interval = setInterval(checkLastSynced, 10000);
    
    // Also listen for storage events
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "business_info_last_synced") {
        setLastSynced(e.newValue);
      }
    };
    
    window.addEventListener("storage", handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [lastSynced]);

  // Format the last synced timestamp
  const getFormattedLastSynced = () => {
    if (!lastSynced) return "لم تتم المزامنة بعد";
    
    try {
      const lastSyncedDate = new Date(lastSynced);
      const now = new Date();
      const diffInMinutes = Math.floor(
        (now.getTime() - lastSyncedDate.getTime()) / (1000 * 60)
      );

      if (diffInMinutes < 1) {
        return "منذ أقل من دقيقة";
      } else if (diffInMinutes < 60) {
        return `منذ ${diffInMinutes} دقيقة`;
      } else if (diffInMinutes < 24 * 60) {
        const hours = Math.floor(diffInMinutes / 60);
        return `منذ ${hours} ساعة`;
      } else {
        const days = Math.floor(diffInMinutes / (24 * 60));
        return `منذ ${days} يوم`;
      }
    } catch (e) {
      return "تاريخ غير صالح";
    }
  };

  const handleSyncClick = () => {
    if (isOnline) {
      setIsSyncing(true);
      triggerSync();
      
      // Simulate sync completion after a short delay
      setTimeout(() => {
        setIsSyncing(false);
        toast.success("تمت المزامنة بنجاح");
        // Update last synced time (should be updated by the actual sync process)
        const newLastSynced = localStorage.getItem("business_info_last_synced");
        if (newLastSynced) {
          setLastSynced(newLastSynced);
        } else {
          const now = new Date().toISOString();
          localStorage.setItem("business_info_last_synced", now);
          setLastSynced(now);
        }
      }, 1000);
    } else {
      toast.error("لا يمكن المزامنة عندما تكون غير متصل بالإنترنت");
    }
  };

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      {isOnline ? (
        <Cloud className="h-4 w-4 text-green-500" />
      ) : (
        <CloudOff className="h-4 w-4 text-red-500" />
      )}
      <span>{isOnline ? "متصل" : "غير متصل"}</span>
      <span className="px-1">•</span>
      <span>آخر مزامنة: {getFormattedLastSynced()}</span>
      <Button
        variant="ghost"
        size="sm"
        className="ml-2 h-7 w-7 p-0"
        onClick={handleSyncClick}
        disabled={isSyncing || !isOnline}
      >
        <RefreshCw
          className={`h-4 w-4 ${isSyncing ? "animate-spin" : ""}`}
        />
        <span className="sr-only">مزامنة</span>
      </Button>
    </div>
  );
}
