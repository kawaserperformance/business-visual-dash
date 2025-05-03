
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { CheckCircle2, CloudOff, RefreshCw, AlertCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ConnectionStatusIndicatorProps {
  isOnline: boolean;
  hasPendingChanges: boolean; 
  lastSyncedAt: Date | null;
  syncStatus?: "synced" | "pending" | "offline" | "stale" | "syncing";
  onClick?: () => void;
  compact?: boolean;
  className?: string;
}

export function ConnectionStatusIndicator({
  isOnline,
  hasPendingChanges,
  lastSyncedAt,
  syncStatus: externalSyncStatus,
  onClick,
  compact = false,
  className
}: ConnectionStatusIndicatorProps) {
  // Determine status based on connection state if not provided externally
  const syncStatus = externalSyncStatus || getDefaultSyncStatus();
  
  function getDefaultSyncStatus() {
    if (!isOnline) return "offline";
    if (hasPendingChanges) return "pending";
    
    // Check if data is stale (older than 1 hour)
    if (lastSyncedAt) {
      const now = new Date();
      const diff = now.getTime() - lastSyncedAt.getTime();
      if (diff > 60 * 60 * 1000) return "stale";
    }
    
    return "synced";
  }
  
  // Format the time since last sync
  const getTimeSinceLastSync = () => {
    if (!lastSyncedAt) return "لم تتم المزامنة بعد";
    
    const now = new Date();
    const diff = now.getTime() - lastSyncedAt.getTime();
    
    if (diff < 60000) {
      return "منذ أقل من دقيقة";
    } else if (diff < 3600000) {
      const minutes = Math.floor(diff / 60000);
      return `منذ ${minutes} ${minutes === 1 ? "دقيقة" : "دقائق"}`;
    } else if (diff < 86400000) {
      const hours = Math.floor(diff / 3600000);
      return `منذ ${hours} ${hours === 1 ? "ساعة" : "ساعات"}`;
    } else {
      const days = Math.floor(diff / 86400000);
      return `منذ ${days} ${days === 1 ? "يوم" : "أيام"}`;
    }
  };
  
  // Handle status display
  const getStatusIndicator = () => {
    if (syncStatus === "syncing") {
      return {
        icon: <RefreshCw className="h-4 w-4 ml-1 animate-spin" />,
        label: "جاري المزامنة",
        description: "جاري مزامنة البيانات...",
        variant: "secondary" as const
      };
    }
    
    if (syncStatus === "offline") {
      return {
        icon: <CloudOff className="h-4 w-4 ml-1" />,
        label: "غير متصل",
        description: "أنت غير متصل بالإنترنت. سيتم حفظ التغييرات محلياً.",
        variant: "destructive" as const
      };
    }
    
    if (syncStatus === "pending") {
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
        description: `آخر تحديث: ${getTimeSinceLastSync()}. انقر للتحديث.`,
        variant: "secondary" as const
      };
    }
    
    return {
      icon: <CheckCircle2 className="h-4 w-4 ml-1" />,
      label: "متزامن",
      description: `آخر تحديث: ${getTimeSinceLastSync()}`,
      variant: "success" as const
    };
  };
  
  const status = getStatusIndicator();
  
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge 
            variant={status.variant} 
            className={cn(
              `cursor-pointer flex items-center gap-1 px-2 py-1`,
              onClick ? "hover:opacity-80" : "",
              className
            )}
            onClick={onClick}
          >
            {status.icon}
            {!compact && status.label}
          </Badge>
        </TooltipTrigger>
        <TooltipContent side="bottom" align="center" className="bg-background">
          <p className="text-sm font-medium">{status.description}</p>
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
