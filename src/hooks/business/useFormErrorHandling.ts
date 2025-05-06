
import { useState, useCallback } from 'react';
import { notification } from '@/utils/notification';

/**
 * هوك موحد للتعامل مع أخطاء النماذج والعمليات
 */
export const useFormErrorHandling = () => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * معالج موحد للعمليات مع إدارة الأخطاء والإشعارات
   */
  const handleOperation = useCallback(async (operation: () => Promise<any>, options: {
    actionName: string;
    notificationId?: string;
    silent?: boolean;
  }) => {
    const { actionName, notificationId, silent = false } = options;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      if (!silent && notificationId) {
        notification.info(`جاري ${actionName}...`, { id: notificationId });
      }
      
      const result = await operation();
      
      if (!silent && notificationId) {
        notification.success(`تم ${actionName} بنجاح`, { id: notificationId });
      }
      
      return result;
    } catch (err) {
      console.error(`خطأ في ${actionName}:`, err);
      const errorMessage = err instanceof Error ? err.message : `فشل في ${actionName}`;
      setError(errorMessage);
      
      if (!silent && notificationId) {
        notification.error(`فشل في ${actionName}`, { 
          id: notificationId,
          description: errorMessage 
        });
      }
      
      return false;
    } finally {
      setIsProcessing(false);
    }
  }, []);

  /**
   * تنظيف حالة الخطأ
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isProcessing,
    error,
    handleOperation,
    clearError
  };
};
