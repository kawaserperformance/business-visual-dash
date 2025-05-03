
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
  const [connectionStability, setConnectionStability] = useState<'stable' | 'unstable' | 'offline'>('stable');
  const connectionCheckerRef = useRef<number | null>(null);
  const reconnectAttemptRef = useRef<number | null>(null);
  const lastCheckTimeRef = useRef<Date>(new Date());
  const stableConnectionCountRef = useRef(0);
  
  // التحقق من الاتصال بطريقة أكثر موثوقية
  const checkConnection = useCallback(async () => {
    try {
      // توثيق وقت الفحص
      lastCheckTimeRef.current = new Date();
      
      // التحقق من حالة الاتصال الفعلية بمحاولة الوصول إلى مورد
      const startTime = performance.now();
      const connectionValid = await checkActualConnection();
      const responseTime = performance.now() - startTime;
      
      // تقييم استقرار الاتصال
      if (connectionValid) {
        // إذا كان الاتصال سريعًا (أقل من 2000 مللي ثانية)، اعتبره مستقرًا
        if (responseTime < 2000) {
          stableConnectionCountRef.current += 1;
          
          // بعد 3 فحوصات مستقرة متتالية، اعتبر الاتصال مستقرًا
          if (stableConnectionCountRef.current >= 3) {
            setConnectionStability('stable');
          }
        } else {
          // اتصال بطيء
          stableConnectionCountRef.current = 0;
          setConnectionStability('unstable');
        }
        
        setFailedChecks(0);
      } else {
        // فشل الاتصال
        stableConnectionCountRef.current = 0;
        setFailedChecks(prev => prev + 1);
        
        if (failedChecks >= 2) {
          setConnectionStability('offline');
        }
      }
      
      // تحديث حالة الاتصال
      const effectiveOnline = connectionValid && failedChecks < 3;
      
      if (isOnline !== effectiveOnline) {
        setIsOnline(effectiveOnline);
        onOnlineStatusChange(effectiveOnline);
      }
      
      return effectiveOnline;
    } catch (error) {
      console.warn('فشل التحقق من الاتصال', error);
      setFailedChecks(prev => prev + 1);
      return false;
    }
  }, [isOnline, onOnlineStatusChange, failedChecks]);
  
  // محاولة إعادة الاتصال تلقائيًا مع تأخير زيادي
  const attemptReconnect = useCallback(() => {
    // حساب وقت الانتظار باستخدام خوارزمية تأخير زيادي مع حد أقصى 30 ثانية
    const backoffDelay = Math.min(Math.pow(2, failedChecks) * 1000, 30000);
    
    console.log(`محاولة إعادة اتصال بعد ${backoffDelay / 1000} ثوان...`);
    
    // إلغاء أي محاولة سابقة
    if (reconnectAttemptRef.current !== null) {
      clearTimeout(reconnectAttemptRef.current);
    }
    
    // جدولة محاولة جديدة
    reconnectAttemptRef.current = window.setTimeout(async () => {
      const online = await checkConnection();
      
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
          toast.success('تم استعادة الاتصال بالإنترنت', {
            id: 'connection-restored'
          });
        }
      } else {
        // فشل المحاولة، جدولة محاولة جديدة
        attemptReconnect();
      }
    }, backoffDelay);
    
  }, [checkConnection, onOnlineStatusChange, triggerSync, failedChecks]);
  
  // إعداد فحص الاتصال الدوري باستخدام تكرار ديناميكي
  useEffect(() => {
    // تكرار الفحص يعتمد على حالة الاستقرار
    const checkInterval = connectionStability === 'stable' ? 60000 : // كل دقيقة إذا كان مستقرًا
                          connectionStability === 'unstable' ? 30000 : // كل 30 ثانية إذا كان غير مستقر
                          15000; // كل 15 ثانية إذا كان غير متصل
    
    if (connectionCheckerRef.current !== null) {
      clearInterval(connectionCheckerRef.current);
    }
    
    connectionCheckerRef.current = window.setInterval(() => {
      checkConnection();
    }, checkInterval);
    
    return () => {
      if (connectionCheckerRef.current !== null) {
        clearInterval(connectionCheckerRef.current);
        connectionCheckerRef.current = null;
      }
    };
  }, [checkConnection, connectionStability]);
  
  // التعامل مع حالات الاتصال وعدم الاتصال
  useEffect(() => {
    // التعامل مع استعادة الاتصال
    const handleOnline = () => {
      console.log('تغيير حالة الاتصال: متصل');
      attemptReconnect();
    };
    
    // التعامل مع فقدان الاتصال
    const handleOffline = () => {
      console.log('تغيير حالة الاتصال: غير متصل');
      setIsOnline(false);
      onOnlineStatusChange(false);
      
      // تجنب إظهار تنبيهات متكررة خلال فترة قصيرة
      const now = new Date();
      const timeSinceLastToast = now.getTime() - lastCheckTimeRef.current.getTime();
      
      // إظهار التنبيه فقط إذا مر أكثر من 30 ثانية منذ آخر تنبيه
      if (timeSinceLastToast > 30000) {
        toast.warning('انقطع الاتصال بالإنترنت، سيتم حفظ التغييرات محلياً', {
          duration: 7000,
          id: 'connection-lost'
        });
      }
      
      // بدء محاولات إعادة الاتصال التلقائي
      attemptReconnect();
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
        clearTimeout(reconnectAttemptRef.current);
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
      'https://www.google.com/favicon.ico',
      'https://www.cloudflare.com/favicon.ico' // نقطة نهاية بديلة
    ];
    
    // محاولة الوصول إلى أي من الموارد مع مهلة زمنية
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    // استخدام Promise.race بدلاً من Promise.any للتوافق
    try {
      const promiseResults = checkEndpoints.map(async (endpoint) => {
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
        
        if (!response.ok) {
          throw new Error('فشل التحقق');
        }
        
        return response;
      });
      
      // استخدام Promise.race بدلاً من Promise.any
      await Promise.race(promiseResults);
      
      clearTimeout(timeoutId);
      return true;
    } catch (error) {
      clearTimeout(timeoutId);
      return false;
    }
  } catch (error) {
    console.warn('فشل التحقق من الاتصال', error);
    return false;
  }
}
