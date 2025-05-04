
import { useState, useCallback, useRef } from 'react';
import { notification } from "@/utils/notification";

interface ErrorHandlingOptions {
  actionName?: string;
  silent?: boolean;
  notificationId?: string; // إضافة معرف للإشعار
  notificationDuration?: number; // مدة ظهور الإشعار
}

/**
 * Hook محسن للتعامل مع أخطاء النماذج مع دعم لمنع الإشعارات المتكررة
 */
export const useFormErrorHandling = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const lastOperationRef = useRef<string | null>(null); // تتبع آخر عملية
  const lastOperationTimeRef = useRef<number | null>(null); // وقت آخر عملية
  
  const handleOperation = useCallback(async <T>(
    operation: () => Promise<T>,
    options: ErrorHandlingOptions = {}
  ): Promise<T | null> => {
    const { 
      actionName = 'العملية', 
      silent = false,
      notificationId = `operation-${Date.now()}`, // معرف فريد
      notificationDuration = 3000 // مدة افتراضية
    } = options;
    
    // تجنب العمليات المتكررة خلال فترة زمنية قصيرة
    const now = Date.now();
    const operationKey = `${actionName}-${notificationId}`;
    
    if (
      lastOperationRef.current === operationKey && 
      lastOperationTimeRef.current && 
      (now - lastOperationTimeRef.current < 1000)
    ) {
      console.log(`Skipping repeated operation: ${operationKey}`);
      return null;
    }
    
    setIsProcessing(true);
    setError(null);
    
    lastOperationRef.current = operationKey;
    lastOperationTimeRef.current = now;
    
    try {
      const result = await operation();
      
      if (!silent) {
        notification.success(`تم ${actionName} بنجاح`, {
          id: notificationId,
          duration: notificationDuration
        });
      }
      
      return result;
    } catch (err) {
      console.error(`Error during ${actionName}:`, err);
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
  }, []);

  return {
    isProcessing,
    error,
    handleOperation,
    clearError: () => setError(null)
  };
};
