import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { RefreshCw, WifiOff, CheckCircle2, Clock, AlertTriangle, Loader, Database } from 'lucide-react';
import { toast } from 'sonner';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function DataConnectionStatus() {
  const { 
    isOnline, 
    hasPendingChanges, 
    lastSyncedAt, 
    triggerSync, 
    refreshData 
  } = useBusinessContext();
  
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastChecked, setLastChecked] = useState<Date>(new Date());
  const [syncAttempts, setSyncAttempts] = useState(0);
  
  // تحديث وقت آخر فحص بشكل دوري
  useEffect(() => {
    const intervalId = setInterval(() => {
      setLastChecked(new Date());
    }, 60000);
    
    return () => clearInterval(intervalId);
  }, []);
  
  // إعادة ضبط عدد محاولات المزامنة عند استعادة الاتصال
  useEffect(() => {
    if (isOnline) {
      setSyncAttempts(0);
    }
  }, [isOnline]);
  
  const handleManualSync = async () => {
    setIsRefreshing(true);
    
    try {
      if (isOnline) {
        await triggerSync();
        toast.success("تمت المزامنة بنجاح");
      } else {
        await refreshData();
        setSyncAttempts(prev => prev + 1);
        toast.info("تم تحديث البيانات المحلية");
      }
    } catch (error) {
      console.error("فشل في المزامنة:", error);
      toast.error("فشل في عملية المزامنة، يرجى المحاولة مرة أخرى");
      setSyncAttempts(prev => prev + 1);
    } finally {
      setIsRefreshing(false);
    }
  };
  
  const formatTime = (date: Date | null) => {
    if (!date) return "غير متاح";
    return date.toLocaleTimeString('ar-SA', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };
  
  const getTimeSinceLastSync = () => {
    if (!lastSyncedAt) return "لم تتم المزامنة بعد";
    
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - lastSyncedAt.getTime()) / 60000);
    
    if (diffInMinutes < 1) return "أقل من دقيقة";
    if (diffInMinutes < 60) return `${diffInMinutes} دقيقة`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} ساعة`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} يوم`;
  };
  
  const getStatusColor = () => {
    if (!isOnline) return "text-red-500";
    if (hasPendingChanges) return "text-amber-500";
    return "text-green-500";
  };
  
  const getStatusIcon = () => {
    if (!isOnline) return <WifiOff className={`h-5 w-5 ${getStatusColor()}`} />;
    if (hasPendingChanges) return <AlertTriangle className={`h-5 w-5 ${getStatusColor()}`} />;
    return <CheckCircle2 className={`h-5 w-5 ${getStatusColor()}`} />;
  };
  
  const getStatusText = () => {
    if (!isOnline) return "غير متصل بالإنترنت";
    if (hasPendingChanges) return "تغييرات بانتظار المزامنة";
    return "متزامن بالكامل";
  };
  
  const getStatusDescription = () => {
    if (!isOnline) {
      if (syncAttempts > 3) {
        return "يبدو أن الاتصال مقطوع لفترة طويلة. تأكد من اتصالك بالإنترنت أو حاول الاتصال بشبكة أخرى.";
      }
      return "تم فقدان الاتصال بالإنترنت. سيتم حفظ التغييرات محلياً ومزامنتها عند استعادة الاتصال.";
    }
    
    if (hasPendingChanges) {
      return "هناك تغييرات تمت محلياً ولم تتم مزامنتها مع السيرفر بعد. اضغط على زر المزامنة لتحديثها.";
    }
    
    return "البيانات متزامنة بالكامل مع السيرفر. آخر تحديث كان منذ " + getTimeSinceLastSync();
  };
  
  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span className="flex items-center">
            <Database className="h-5 w-5 ml-2 text-primary" />
            حالة الاتصال والمزامنة
          </span>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div>
                  {getStatusIcon()}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                {getStatusDescription()}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className={`text-lg font-medium ${getStatusColor()} flex items-center justify-between`}>
            <span className="flex items-center">
              {getStatusText()}
            </span>
            {isOnline && hasPendingChanges && (
              <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-300 text-xs">
                {syncAttempts > 0 ? `${syncAttempts} محاولات مزامنة` : 'بانتظار المزامنة'}
              </Badge>
            )}
          </div>
          
          <div className="text-sm text-muted-foreground">
            {getStatusDescription()}
          </div>
          
          <Separator className="my-2" />
          
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">آخر مزامنة:</span>
              </div>
              <div className="text-sm">
                {formatTime(lastSyncedAt)}
                <span className="text-xs text-muted-foreground mr-1">
                  (منذ {getTimeSinceLastSync()})
                </span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">آخر فحص للاتصال:</span>
              </div>
              <div className="text-sm">
                {formatTime(lastChecked)}
              </div>
            </div>
          </div>
          
          <div className="pt-4">
            <Button 
              onClick={handleManualSync} 
              disabled={isRefreshing}
              className="w-full"
            >
              {isRefreshing ? (
                <>
                  <Loader className="h-4 w-4 ml-2 animate-spin" />
                  جاري المزامنة...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 ml-2" />
                  {isOnline ? 'مزامنة الآن' : 'تحديث البيانات المحلية'}
                </>
              )}
            </Button>
          </div>
          
          {!isOnline && (
            <div className="pt-2 text-xs text-muted-foreground text-center">
              سيتم المزامنة تلقائيًا عند استعادة الاتصال بالإنترنت
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
