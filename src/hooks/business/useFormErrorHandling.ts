
import { useState, useCallback } from 'react';
import { notification } from "@/utils/notification";

interface ErrorHandlingOptions {
  actionName?: string;
  silent?: boolean;
}

export const useFormErrorHandling = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  const handleOperation = useCallback(async <T>(
    operation: () => Promise<T>,
    options: ErrorHandlingOptions = {}
  ): Promise<T | null> => {
    const { actionName = 'العملية', silent = false } = options;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const result = await operation();
      if (!silent) {
        notification.success(`تم ${actionName} بنجاح`);
      }
      return result;
    } catch (err) {
      console.error(`Error during ${actionName}:`, err);
      setError(err instanceof Error ? err : new Error(String(err)));
      
      if (!silent) {
        notification.error(`حدث خطأ أثناء ${actionName}`, {
          description: err instanceof Error ? err.message : 'يرجى المحاولة مرة أخرى'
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
