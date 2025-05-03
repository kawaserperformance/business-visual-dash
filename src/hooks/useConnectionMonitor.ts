
import { useEffect, useState, useRef, useCallback } from 'react';
import { toast } from "sonner";
import { getPendingChangesState } from '@/contexts/dataSyncUtils';

/**
 * Hook لمراقبة حالة الاتصال بالإنترنت
 */
export function useConnectionMonitor(
  onOnlineStatusChange: (isOnline: boolean) => void,
  triggerSync: () => void
) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [wasOffline, setWasOffline] = useState(false);
  const connectionCheckerRef = useRef<number | null>(null);
  
  const checkConnection = useCallback(() => {
    // التحقق من الاتصال بطريقة أكثر موثوقية
    const recentFailures = parseInt(localStorage.getItem('recent_failed_requests') || '0', 10);
    const effectiveOnline = navigator.onLine && recentFailures < 3;
    
    if (isOnline !== effectiveOnline) {
      setIsOnline(effectiveOnline);
      onOnlineStatusChange(effectiveOnline);
    }
  }, [isOnline, onOnlineStatusChange]);
  
  useEffect(() => {
    // التحقق من الاتصال كل دقيقة
    connectionCheckerRef.current = window.setInterval(() => {
      checkConnection();
    }, 60000);
    
    return () => {
      if (connectionCheckerRef.current !== null) {
        clearInterval(connectionCheckerRef.current);
        connectionCheckerRef.current = null;
      }
    };
  }, [checkConnection]);
  
  useEffect(() => {
    // التعامل مع استعادة الاتصال
    const handleOnline = () => {
      setIsOnline(true);
      setWasOffline(true);
      onOnlineStatusChange(true);
      
      const hasPendingChanges = getPendingChangesState();
      if (hasPendingChanges) {
        toast.info('استعادة الاتصال، جاري مزامنة التغييرات...', {
          duration: 5000,
          id: 'connection-restored'
        });
        
        // تأخير قليل للتأكد من استقرار الاتصال
        setTimeout(() => {
          triggerSync();
        }, 1500);
      } else {
        toast.success('تم استعادة الاتصال', {
          id: 'connection-restored'
        });
      }
    };
    
    // التعامل مع فقدان الاتصال
    const handleOffline = () => {
      setIsOnline(false);
      onOnlineStatusChange(false);
      
      toast.warning('انقطع الاتصال بالإنترنت، سيتم حفظ التغييرات محلياً', {
        duration: 7000,
        id: 'connection-lost'
      });
    };
    
    // إعداد مراقبي الأحداث
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    // التحقق الأولي من الاتصال
    checkConnection();
    
    return () => {
      // إزالة مراقبي الأحداث عند تفكيك المكون
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [onOnlineStatusChange, triggerSync, checkConnection]);
  
  return isOnline;
}

// وظيفة مساعدة للتحقق من الاتصال
export async function checkActualConnection(): Promise<boolean> {
  try {
    // محاولة الوصول إلى مورد صغير بدون cache
    const response = await fetch('/favicon.ico', {
      method: 'HEAD',
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });
    
    return response.ok;
  } catch (error) {
    console.warn('فشل التحقق من الاتصال', error);
    return false;
  }
}
