
import { useState, useCallback, useRef } from 'react';
import { notification } from "@/utils/notification";

interface ErrorHandlingOptions {
  actionName?: string;
  silent?: boolean;
  notificationId?: string; // معرف للإشعار
  notificationDuration?: number; // مدة ظهور الإشعار
  throttleMs?: number; // فترة التخفيف لمنع العمليات المتكررة
}

/**
 * Hook محسن للتعامل مع أخطاء النماذج مع دعم لمنع الإشعارات المتكررة وتحسين الأداء
 */
export const useFormErrorHandling = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const lastOperationRef = useRef<string | null>(null); // تتبع آخر عملية
  const lastOperationTimeRef = useRef<number | null>(null); // وقت آخر عملية
  const operationsCache = useRef<Map<string, { timestamp: number, result: any }>>(new Map());
  
  // تنظيف الذاكرة من العمليات القديمة لتجنب تسرب الذاكرة
  const cleanupCache = useCallback(() => {
    const now = Date.now();
    const expiryTime = 30 * 60 * 1000; // 30 دقيقة
    
    operationsCache.current.forEach((value, key) => {
      if (now - value.timestamp > expiryTime) {
        operationsCache.current.delete(key);
      }
    });
  }, []);
  
  const handleOperation = useCallback(async <T>(
    operation: () => Promise<T>,
    options: ErrorHandlingOptions = {}
  ): Promise<T | null> => {
    const { 
      actionName = 'العملية', 
      silent = false,
      notificationId = `operation-${Date.now()}`, // معرف فريد
      notificationDuration = 3000, // مدة افتراضية
      throttleMs = 1000 // فترة التخفيف الافتراضية (1 ثانية)
    } = options;
    
    // تنظيف الذاكرة المؤقتة كل 10 عمليات بشكل تقريبي
    if (Math.random() > 0.9) {
      cleanupCache();
    }
    
    // تجنب العمليات المتكررة خلال فترة زمنية قصيرة
    const now = Date.now();
    const operationKey = `${actionName}-${notificationId}`;
    
    // التحقق من وجود نتيجة مخزنة مؤقتًا وعدم انتهاء صلاحيتها
    const cachedOperation = operationsCache.current.get(operationKey);
    if (cachedOperation && (now - cachedOperation.timestamp < throttleMs)) {
      console.log(`استخدام نتيجة مخزنة مؤقتًا للعملية: ${operationKey}`);
      return cachedOperation.result;
    }
    
    if (
      lastOperationRef.current === operationKey && 
      lastOperationTimeRef.current && 
      (now - lastOperationTimeRef.current < throttleMs)
    ) {
      console.log(`تجاهل عملية متكررة: ${operationKey}`);
      return null;
    }
    
    setIsProcessing(true);
    setError(null);
    
    lastOperationRef.current = operationKey;
    lastOperationTimeRef.current = now;
    
    try {
      const result = await operation();
      
      // تخزين النتيجة مؤقتًا
      operationsCache.current.set(operationKey, {
        timestamp: now,
        result
      });
      
      if (!silent) {
        notification.success(`تم ${actionName} بنجاح`, {
          id: notificationId,
          duration: notificationDuration
        });
      }
      
      return result;
    } catch (err) {
      console.error(`خطأ أثناء ${actionName}:`, err);
      setError(err instanceof Error ? err : new Error(String(err)));
      
      if (!silent) {
        notification.error(`حدث خطأ أثناء ${actionName}`, {
          id: notificationId,
          description: err instanceof Error ? err.message : 'يرجى المحاولة مرة أخرى',
          duration: notificationDuration
        });
      }
      
      return null;
    } finally {
      setIsProcessing(false);
    }
  }, [cleanupCache]);

  return {
    isProcessing,
    error,
    handleOperation,
    clearError: () => setError(null)
  };
};
