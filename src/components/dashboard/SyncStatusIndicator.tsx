
import React, { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { CheckCircle2, CloudOff, RefreshCw, Info, AlertCircle, Clock } from "lucide-react";

export function SyncStatusIndicator() {
  const { lastSyncedAt, isOnline, hasPendingChanges, triggerSync } = useBusinessContext();
  const [timeAgo, setTimeAgo] = useState<string>("");
  const [syncStatus, setSyncStatus] = useState<"synced" | "pending" | "offline" | "stale" | "syncing">("synced");
  const [isSyncing, setIsSyncing] = useState(false);
  
  // Format the last synced time
  useEffect(() => {
    const updateTimeAgo = () => {
      if (!lastSyncedAt) {
        setTimeAgo("لم تتم المزامنة بعد");
        setSyncStatus("stale");
        return;
      }
      
      const now = new Date();
      const diff = now.getTime() - lastSyncedAt.getTime();
      
      // Check if data is stale (older than 1 hour)
      if (diff > 60 * 60 * 1000) {
        setSyncStatus("stale");
      } else {
        setSyncStatus(hasPendingChanges ? "pending" : isOnline ? "synced" : "offline");
      }
      
      // Convert to appropriate time unit
      if (diff < 60000) {
        setTimeAgo("منذ أقل من دقيقة");
      } else if (diff < 3600000) {
        const minutes = Math.floor(diff / 60000);
        setTimeAgo(`منذ ${minutes} ${minutes === 1 ? "دقيقة" : "دقائق"}`);
      } else if (diff < 86400000) {
        const hours = Math.floor(diff / 3600000);
        setTimeAgo(`منذ ${hours} ${hours === 1 ? "ساعة" : "ساعات"}`);
      } else {
        const days = Math.floor(diff / 86400000);
        setTimeAgo(`منذ ${days} ${days === 1 ? "يوم" : "أيام"}`);
      }
    };
    
    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [lastSyncedAt, hasPendingChanges, isOnline]);

  const handleSync = async () => {
    if (isSyncing) return;
    
    setIsSyncing(true);
    setSyncStatus("syncing");
    
    try {
      await triggerSync();
    } finally {
      setIsSyncing(false);
    }
  };
  
  // Handle status display
  const getStatusIndicator = () => {
    if (syncStatus === "syncing" || isSyncing) {
      return {
        icon: <RefreshCw className="h-4 w-4 ml-1 animate-spin" />,
        label: "جاري المزامنة",
        description: "جاري مزامنة البيانات...",
        variant: "secondary" as const
      };
    }
    
    if (!isOnline) {
      return {
        icon: <CloudOff className="h-4 w-4 ml-1" />,
        label: "غير متصل",
        description: "أنت غير متصل بالإنترنت. سيتم حفظ التغييرات محلياً.",
        variant: "destructive" as const
      };
    }
    
    if (hasPendingChanges) {
      return {
        icon: <Clock className="h-4 w-4 ml-1 animate-pulse" />,
        label: "غير متزامن",
        description: "لديك تغييرات غير متزامنة. انقر لمزامنة البيانات.",
        variant: "outline" as const
      };
    }
    
    if (syncStatus === "stale") {
      return {
        icon: <AlertCircle className="h-4 w-4 ml-1" />,
        label: "البيانات قديمة",
        description: `آخر تحديث: ${timeAgo}. انقر للتحديث.`,
        variant: "secondary" as const
      };
    }
    
    return {
      icon: <CheckCircle2 className="h-4 w-4 ml-1" />,
      label: "متزامن",
      description: `آخر تحديث: ${timeAgo}`,
      variant: "outline" as const
    };
  };
  
  const status = getStatusIndicator();
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge 
            variant={status.variant} 
            className={`cursor-pointer flex items-center gap-1 px-2 py-1 ${isSyncing ? 'opacity-80' : ''}`}
            onClick={hasPendingChanges || syncStatus === "stale" || !isOnline ? handleSync : undefined}
          >
            {status.icon}
            {status.label}
            <Info className="h-3 w-3 mr-1 text-muted-foreground" />
          </Badge>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="bg-background">
          <p className="text-sm">{status.description}</p>
          {lastSyncedAt && (
            <p className="text-xs text-muted-foreground mt-1">
              آخر مزامنة: {lastSyncedAt.toLocaleString('ar-SA')}
            </p>
          )}
          {!isOnline && hasPendingChanges && (
            <p className="text-xs text-amber-500 mt-1">
              سيتم مزامنة التغييرات عند استعادة الاتصال
            </p>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
