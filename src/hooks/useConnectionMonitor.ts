
import { useEffect, useState, useRef, useCallback } from 'react';
import { toast } from "sonner";
import { getPendingChangesState } from '@/contexts/dataSyncUtils';

/**
 * Hook لمراقبة حالة الاتصال بالإنترنت مع محاولات إعادة اتصال وتحسينات
 */
export function useConnectionMonitor(
  onOnlineStatusChange: (isOnline: boolean) => void,
  triggerSync: () => void
) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [wasOffline, setWasOffline] = useState(false);
  const [failedChecks, setFailedChecks] = useState(0);
  const connectionCheckerRef = useRef<number | null>(null);
  const reconnectAttemptRef = useRef<number | null>(null);
  
  // التحقق من الاتصال بطريقة أكثر موثوقية
  const checkConnection = useCallback(async () => {
    try {
      // التحقق من حالة الاتصال الفعلية بمحاولة الوصول إلى مورد
      const connectionValid = await checkActualConnection();
      
      // تحديث عدد الفحوصات الفاشلة
      if (!connectionValid) {
        setFailedChecks(prev => Math.min(prev + 1, 5));
      } else {
        setFailedChecks(0);
      }
      
      // تحديث حالة الاتصال بناءً على النتائج
      const effectiveOnline = navigator.onLine && failedChecks < 3;
      
      if (isOnline !== effectiveOnline) {
        setIsOnline(effectiveOnline);
        onOnlineStatusChange(effectiveOnline);
      }
      
      return effectiveOnline;
    } catch (error) {
      console.warn('فشل التحقق من الاتصال', error);
      return false;
    }
  }, [isOnline, onOnlineStatusChange, failedChecks]);
  
  // محاولة إعادة الاتصال تلقائيًا
  const attemptReconnect = useCallback(() => {
    checkConnection().then(online => {
      if (online) {
        // استعادة الاتصال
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
        
        // إيقاف محاولات إعادة الاتصال
        if (reconnectAttemptRef.current !== null) {
          clearInterval(reconnectAttemptRef.current);
          reconnectAttemptRef.current = null;
        }
      }
    });
  }, [checkConnection, onOnlineStatusChange, triggerSync]);
  
  // إعداد فحص الاتصال الدوري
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
  
  // التعامل مع حالات الاتصال وعدم الاتصال
  useEffect(() => {
    // التعامل مع استعادة الاتصال
    const handleOnline = () => {
      attemptReconnect();
    };
    
    // التعامل مع فقدان الاتصال
    const handleOffline = () => {
      setIsOnline(false);
      onOnlineStatusChange(false);
      
      toast.warning('انقطع الاتصال بالإنترنت، سيتم حفظ التغييرات محلياً', {
        duration: 7000,
        id: 'connection-lost'
      });
      
      // بدء محاولات إعادة الاتصال التلقائي كل 30 ثانية
      if (reconnectAttemptRef.current === null) {
        reconnectAttemptRef.current = window.setInterval(() => {
          console.log('محاولة إعادة اتصال تلقائية...');
          attemptReconnect();
        }, 30000);
      }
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
      
      // إيقاف محاولات إعادة الاتصال
      if (reconnectAttemptRef.current !== null) {
        clearInterval(reconnectAttemptRef.current);
        reconnectAttemptRef.current = null;
      }
    };
  }, [onOnlineStatusChange, triggerSync, checkConnection, attemptReconnect]);
  
  return isOnline;
}

// وظيفة مساعدة محسنة للتحقق من الاتصال
export async function checkActualConnection(): Promise<boolean> {
  try {
    // محاولة الوصول إلى عدة موارد للتحقق من الاتصال
    const checkEndpoints = [
      '/favicon.ico', 
      'https://www.google.com/favicon.ico'
    ];
    
    // محاولة الوصول إلى أي من الموارد مع مهلة زمنية
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    for (const endpoint of checkEndpoints) {
      try {
        const response = await fetch(endpoint, {
          method: 'HEAD',
          cache: 'no-store',
          headers: {
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
            'Expires': '0'
          },
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        return response.ok;
      } catch (endpointError) {
        console.warn(`فشل الوصول إلى ${endpoint}`, endpointError);
        // استمر للمحاولة التالية
      }
    }
    
    clearTimeout(timeoutId);
    return false;
  } catch (error) {
    console.warn('فشل التحقق من الاتصال', error);
    return false;
  }
}

