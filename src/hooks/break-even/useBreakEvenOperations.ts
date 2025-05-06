
import { useCallback, useState } from "react";
import { BusinessParams } from "@/utils/calculationUtils";
import { notification } from "@/utils/notification";

/**
 * هوك لعمليات نقطة التعادل مثل التحديث والحفظ
 */
export const useBreakEvenOperations = (
  updateBusinessParams: (params: BusinessParams) => void,
  saveAllData: () => Promise<void>,
  validateParams: (params: BusinessParams) => boolean,
  setHasError: (hasError: boolean) => void
) => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // مساعد لمعالجة العمليات مع إدارة الحالة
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
  
  // تحديث البيانات مع تحسين رسائل المستخدم
  const refreshCalculations = useCallback(() => {
    return handleOperation(async () => {
      try {
        notification.success("تم تحديث البيانات بنجاح", {
          description: "تم تحديث جميع الحسابات"
        });
        setHasError(false);
        return true;
      } finally {
        // تم نقل إدارة حالة التحميل إلى المستدعي
      }
    }, { actionName: 'تحديث الحسابات', notificationId: 'refresh-data' });
  }, [handleOperation, setHasError]);
  
  // حفظ التغييرات مع إدارة أفضل للخطأ
  const saveChanges = useCallback(async (params: BusinessParams) => {
    return handleOperation(async () => {
      try {
        // التحقق من صحة البيانات قبل الحفظ
        if (!validateParams(params)) {
          // إذا كانت هناك أخطاء في التحقق، أظهرها للمستخدم
          notification.error("خطأ في البيانات المدخلة", {
            description: "يرجى تصحيح الأخطاء قبل حفظ البيانات."
          });
          return false;
        }
        
        updateBusinessParams(params);
        await saveAllData();
        setHasError(false);
        return true;
      } finally {
        // تم نقل إدارة حالة التحميل إلى المستدعي
      }
    }, { 
      actionName: 'حفظ البيانات', 
      notificationId: 'save-changes',
      silent: false 
    });
  }, [updateBusinessParams, saveAllData, validateParams, handleOperation, setHasError]);

  // مسح رسائل الخطأ
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isProcessing,
    error,
    refreshCalculations,
    saveChanges,
    clearError
  };
};
