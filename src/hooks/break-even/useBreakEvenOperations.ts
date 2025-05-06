
import { useCallback } from "react";
import { BusinessParams } from "@/utils/calculationUtils";
import { notification } from "@/utils/notification";
import { useFormErrorHandling } from "@/hooks/business/useFormErrorHandling";

/**
 * هوك لعمليات نقطة التعادل مثل التحديث والحفظ
 */
export const useBreakEvenOperations = (
  updateBusinessParams: (params: BusinessParams) => void,
  saveAllData: () => Promise<void>,
  validateParams: (params: BusinessParams) => boolean,
  setHasError: (hasError: boolean) => void
) => {
  // استخدام هوك إدارة الأخطاء لتوحيد التعامل مع الأخطاء
  const { 
    isProcessing, 
    error,
    handleOperation, 
    clearError 
  } = useFormErrorHandling();
  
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

  return {
    isProcessing,
    error,
    refreshCalculations,
    saveChanges,
    clearError
  };
};
