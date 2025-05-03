
import React, { useState, useEffect } from "react";
import { SyncStatusIndicator } from "@/components/dashboard/SyncStatusIndicator";
import { Button } from "@/components/ui/button";
import { RefreshCw, AlertTriangle, WifiOff } from "lucide-react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function DashboardSyncIndicator() {
  const { triggerSync, isOnline, hasPendingChanges, lastSyncedAt, refreshData } = useBusinessContext();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [offlineDetected, setOfflineDetected] = useState(!navigator.onLine);
  const [retryCount, setRetryCount] = useState(0);

  // محاولات إعادة الاتصال تلقائيًا عند فقد الاتصال
  useEffect(() => {
    let retryTimer: NodeJS.Timeout;
    
    // عند فقدان الاتصال، حاول إعادة المزامنة كل دقيقة لمدة 5 محاولات
    if (!isOnline && hasPendingChanges && retryCount < 5) {
      retryTimer = setTimeout(() => {
        console.log("محاولة إعادة المزامنة تلقائيًا...", retryCount + 1);
        triggerSync();
        setRetryCount(retryCount + 1);
      }, 60000); // محاولة كل دقيقة
    }
    
    // إعادة تعيين عداد المحاولات عند استعادة الاتصال
    if (isOnline) {
      setRetryCount(0);
    }
    
    return () => {
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, [isOnline, hasPendingChanges, retryCount, triggerSync]);

  // مراقبة حالة الاتصال
  useEffect(() => {
    const handleOnline = () => {
      if (offlineDetected) {
        setOfflineDetected(false);
        if (hasPendingChanges) {
          toast.info("تم استعادة الاتصال", {
            description: "جاري مزامنة التغييرات المعلقة...",
            id: "connection-restored"
          });
          setTimeout(() => triggerSync(), 1000);
        } else {
          toast.success("تم استعادة الاتصال", {
            description: "يمكنك الآن مزامنة البيانات",
            id: "connection-restored"
          });
        }
      }
    };
    
    const handleOffline = () => {
      setOfflineDetected(true);
      toast.warning("انقطع الاتصال بالإنترنت", {
        description: "سيتم حفظ التغييرات محلياً حتى استعادة الاتصال",
        id: "connection-lost"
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

  // اختيار أيقونة الحالة المناسبة
  const getStatusIcon = () => {
    if (!isOnline) return <WifiOff className="h-3 w-3 text-amber-500" />;
    if (hasPendingChanges) return <AlertTriangle className="h-3 w-3 text-amber-500" />;
    return <RefreshCw className={`h-3 w-3 ${isRefreshing ? 'animate-spin text-primary' : ''}`} />;
  };

  return (
    <TooltipProvider>
      <div className="flex items-center gap-3">
        <SyncStatusIndicator />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleManualSync}
              disabled={isRefreshing}
              className={`text-xs ${isRefreshing ? 'opacity-70' : ''}`}
            >
              <div className="flex items-center gap-1">
                {getStatusIcon()}
                <span>
                  {isRefreshing ? 'جاري المزامنة...' : 
                   !isOnline ? 'وضع عدم الاتصال' :
                   hasPendingChanges ? 'تغييرات معلقة' : 'مزامنة'}
                </span>
              </div>
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" align="center" className="p-3 max-w-xs">
            <div className="text-xs space-y-1">
              <p className="font-medium">{getLastSyncedText()}</p>
              {!isOnline && (
                <p className="text-amber-500">أنت في وضع عدم الاتصال. التغييرات محفوظة محلياً.</p>
              )}
              {hasPendingChanges && isOnline && (
                <p className="text-amber-500">لديك تغييرات بانتظار المزامنة.</p>
              )}
              {!hasPendingChanges && isOnline && (
                <p className="text-green-500">البيانات متزامنة بالكامل.</p>
              )}
            </div>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

