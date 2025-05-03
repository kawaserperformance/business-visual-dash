
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { RefreshCw, WifiOff, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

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
  
  // تحديث وقت آخر فحص بشكل دوري
  useEffect(() => {
    const intervalId = setInterval(() => {
      setLastChecked(new Date());
    }, 60000);
    
    return () => clearInterval(intervalId);
  }, []);
  
  const handleManualSync = async () => {
    setIsRefreshing(true);
    
    try {
      if (isOnline) {
        await triggerSync();
      } else {
        await refreshData();
      }
    } catch (error) {
      console.error("فشل في المزامنة:", error);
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
  
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center justify-between">
          <span>حالة الاتصال والمزامنة</span>
          {getStatusIcon()}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className={`text-lg font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </div>
          
          <Separator />
          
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
              <RefreshCw className={`h-4 w-4 ml-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'جاري المزامنة...' : isOnline ? 'مزامنة الآن' : 'تحديث البيانات المحلية'}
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

