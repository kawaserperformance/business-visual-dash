
import React from 'react';
import { Wifi, WifiOff, CloudSync, CloudOff, Check, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ConnectionStatusProps {
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
  onSyncClick?: () => void;
}

export function ConnectionStatus({ isOnline, hasPendingChanges, lastSyncedAt, onSyncClick }: ConnectionStatusProps) {
  const getConnectionIcon = () => {
    if (!isOnline) {
      return <WifiOff className="h-4 w-4 text-destructive" />;
    }
    return <Wifi className="h-4 w-4 text-success" />;
  };

  const getSyncIcon = () => {
    if (!isOnline) {
      return <CloudOff className="h-4 w-4 text-muted-foreground" />;
    }
    if (hasPendingChanges) {
      return <AlertCircle className="h-4 w-4 text-warning animate-pulse" />;
    }
    return <Check className="h-4 w-4 text-success" />;
  };

  const getSyncStatus = () => {
    if (!isOnline) {
      return "غير متزامن (وضع غير متصل)";
    }
    if (hasPendingChanges) {
      return "توجد تغييرات غير متزامنة";
    }
    if (lastSyncedAt) {
      return `تمت المزامنة ${formatDistanceToNow(lastSyncedAt, { locale: ar, addSuffix: true })}`;
    }
    return "لم تتم المزامنة بعد";
  };

  const getConnectionTooltip = () => {
    if (!isOnline) {
      return "أنت حاليًا غير متصل بالإنترنت. التغييرات ستُحفظ محليًا فقط وستتم مزامنتها عند استعادة الاتصال.";
    }
    return "أنت متصل بالإنترنت. جميع التغييرات سيتم حفظها وتزامنها.";
  };

  const getSyncTooltip = () => {
    if (!isOnline) {
      return "لا يمكن مزامنة البيانات في وضع عدم الاتصال. سيتم تزامن البيانات تلقائيًا عند استعادة الاتصال.";
    }
    if (hasPendingChanges) {
      return "توجد تغييرات بحاجة للمزامنة. اضغط للمزامنة الآن.";
    }
    if (lastSyncedAt) {
      return `آخر مزامنة كانت ${formatDistanceToNow(lastSyncedAt, { locale: ar, addSuffix: true })}`;
    }
    return "لم تتم مزامنة البيانات بعد. اضغط للمزامنة الآن.";
  };

  return (
    <div className="flex items-center gap-4 text-sm">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="flex items-center gap-1 px-2 py-1 rounded-md bg-muted">
              {getConnectionIcon()}
              <span className="ml-1">{isOnline ? "متصل" : "غير متصل"}</span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{getConnectionTooltip()}</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <div 
              className={`flex items-center gap-1 px-2 py-1 rounded-md bg-muted ${isOnline && hasPendingChanges ? 'cursor-pointer' : ''}`}
              onClick={isOnline && hasPendingChanges && onSyncClick ? onSyncClick : undefined}
            >
              {getSyncIcon()}
              <span className="ml-1">
                {getSyncStatus()}
              </span>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{getSyncTooltip()}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
