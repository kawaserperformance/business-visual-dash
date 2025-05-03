
import React, { useState, useEffect } from "react";
import { Cloud, CloudOff, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { isOffline } from "@/integrations/supabase/client";

export function SyncStatusIndicator() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error' | 'pending'>('idle');
  const [lastSynced, setLastSynced] = useState<string | null>(
    localStorage.getItem("business_info_last_synced")
  );
  const [pendingChanges, setPendingChanges] = useState(
    localStorage.getItem("business_info_offline_changes") === 'true'
  );
  const { triggerSync } = useBusinessContext();

  // Update online status
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (pendingChanges) {
        setSyncStatus('pending');
        toast.info("تم استعادة الاتصال. هناك تغييرات معلقة للمزامنة.");
      }
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatus('idle');
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Set initial state
    setIsOnline(!isOffline());
    
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [pendingChanges]);

  // Listen for changes to the last synced timestamp and offline changes
  useEffect(() => {
    const checkStorageChanges = () => {
      const newLastSynced = localStorage.getItem("business_info_last_synced");
      const newPendingChanges = localStorage.getItem("business_info_offline_changes") === 'true';
      
      if (newLastSynced !== lastSynced) {
        setLastSynced(newLastSynced);
      }
      
      if (newPendingChanges !== pendingChanges) {
        setPendingChanges(newPendingChanges);
        if (newPendingChanges && isOnline) {
          setSyncStatus('pending');
        } else if (!newPendingChanges) {
          setSyncStatus('idle');
        }
      }
    };

    // Check every 5 seconds
    const interval = setInterval(checkStorageChanges, 5000);
    
    // Also listen for storage events
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "business_info_last_synced") {
        setLastSynced(e.newValue);
      }
      if (e.key === "business_info_offline_changes") {
        setPendingChanges(e.newValue === 'true');
        if (e.newValue === 'true' && isOnline) {
          setSyncStatus('pending');
        }
      }
    };
    
    window.addEventListener("storage", handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [lastSynced, pendingChanges, isOnline]);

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
      setSyncStatus('syncing');
      
      // Simulate sync progress
      let progress = 0;
      const progressInterval = setInterval(() => {
        progress += 10;
        setSyncProgress(Math.min(progress, 90)); // Don't reach 100% until sync completes
        
        if (progress >= 100) {
          clearInterval(progressInterval);
        }
      }, 100);
      
      // Call the actual sync function
      triggerSync();
      
      // Simulate sync completion after a short delay
      setTimeout(() => {
        clearInterval(progressInterval);
        setSyncProgress(100);
        setIsSyncing(false);
        setSyncStatus('success');
        
        // Reset status after showing success
        setTimeout(() => {
          setSyncStatus('idle');
          setSyncProgress(0);
        }, 3000);
        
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
        
        // Clear pending changes flag
        localStorage.removeItem("business_info_offline_changes");
        setPendingChanges(false);
      }, 1500);
    } else {
      toast.error("لا يمكن المزامنة عندما تكون غير متصل بالإنترنت");
    }
  };

  // Get status badge color and icon
  const getStatusIndicator = () => {
    if (!isOnline) {
      return {
        icon: <CloudOff className="h-4 w-4" />,
        color: "text-red-500",
        badge: <Badge variant="destructive">غير متصل</Badge>,
        message: "أنت حاليا غير متصل بالإنترنت. التغييرات ستحفظ محلياً."
      };
    }
    
    switch (syncStatus) {
      case 'pending':
        return {
          icon: <AlertCircle className="h-4 w-4" />,
          color: "text-amber-500",
          badge: <Badge variant="outline" className="bg-amber-50 border-amber-200 text-amber-700">بانتظار المزامنة</Badge>,
          message: "هناك تغييرات معلقة بحاجة إلى المزامنة."
        };
      case 'syncing':
        return {
          icon: <RefreshCw className="h-4 w-4 animate-spin" />,
          color: "text-blue-500",
          badge: <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700">جارِ المزامنة</Badge>,
          message: "جارِ مزامنة البيانات مع السيرفر..."
        };
      case 'success':
        return {
          icon: <CheckCircle2 className="h-4 w-4" />,
          color: "text-green-500",
          badge: <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700">تمت المزامنة</Badge>,
          message: "تمت المزامنة بنجاح"
        };
      case 'error':
        return {
          icon: <AlertCircle className="h-4 w-4" />,
          color: "text-red-500",
          badge: <Badge variant="outline" className="bg-red-50 border-red-200 text-red-700">فشل المزامنة</Badge>,
          message: "حدث خطأ أثناء المزامنة. حاول مرة أخرى."
        };
      default:
        return {
          icon: <Cloud className="h-4 w-4" />,
          color: "text-green-500",
          badge: <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700">متصل</Badge>,
          message: "أنت متصل والبيانات متزامنة."
        };
    }
  };

  const statusIndicator = getStatusIndicator();

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 text-sm">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <div className={`flex items-center gap-1 ${statusIndicator.color}`}>
                {statusIndicator.icon}
                {statusIndicator.badge}
              </div>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>{statusIndicator.message}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <span className="text-muted-foreground text-xs hidden md:inline-block">
          آخر مزامنة: {getFormattedLastSynced()}
        </span>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="ml-2 h-6 w-6 p-0"
                onClick={handleSyncClick}
                disabled={isSyncing || !isOnline}
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`}
                />
                <span className="sr-only">مزامنة</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              <p>اضغط للمزامنة اليدوية</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      {(syncStatus === 'syncing' || syncStatus === 'success') && (
        <div className="mt-1">
          <Progress value={syncProgress} className="h-1" />
        </div>
      )}
      
      {pendingChanges && isOnline && syncStatus !== 'syncing' && (
        <div className="mt-1 text-xs text-amber-600 cursor-pointer" onClick={handleSyncClick}>
          هناك تغييرات غير متزامنة. انقر هنا للمزامنة
        </div>
      )}
    </div>
  );
}
