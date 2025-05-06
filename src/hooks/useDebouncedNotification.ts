
import { useCallback, useRef } from "react";
import { notification } from "@/utils/notification";

type NotificationType = "success" | "error" | "warning" | "info";

interface DebouncedNotificationOptions {
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

/**
 * هوك مخصص للتعامل مع الإشعارات المؤجلة (debounced)
 * يمنع تكرار إظهار نفس الإشعار خلال فترة زمنية محددة
 */
export const useDebouncedNotification = (debounceTime: number = 2000) => {
  // استخدام useRef للاحتفاظ بالمؤقتات وتتبع آخر عرض للإشعارات
  const timerRef = useRef<Record<string, NodeJS.Timeout>>({});
  const lastShownRef = useRef<Record<string, number>>({});
  
  /**
   * إظهار إشعار مؤجل مع منع تكرار نفس الإشعار خلال الفترة الزمنية المحددة
   */
  const debouncedNotify = useCallback((
    type: NotificationType, 
    message: string, 
    id: string = "notification", 
    options?: DebouncedNotificationOptions
  ) => {
    const now = Date.now();
    const lastShown = lastShownRef.current[id] || 0;
    
    // تنظيف مؤقت سابق لنفس الإشعار إن وجد
    if (timerRef.current[id]) {
      clearTimeout(timerRef.current[id]);
      delete timerRef.current[id];
    }
    
    // التحقق من إمكانية عرض الإشعار بناءً على الوقت منذ آخر عرض
    if (now - lastShown >= debounceTime) {
      // عرض الإشعار فوراً
      notification.notify(type, message, {
        id,
        ...options
      });
      
      // تحديث وقت آخر عرض
      lastShownRef.current[id] = now;
    } else {
      // تأجيل العرض للفترة المتبقية من debounceTime
      const remainingTime = debounceTime - (now - lastShown);
      
      timerRef.current[id] = setTimeout(() => {
        notification.notify(type, message, {
          id,
          ...options
        });
        
        // تحديث وقت آخر عرض
        lastShownRef.current[id] = Date.now();
        
        // تنظيف المؤقت بعد التنفيذ
        delete timerRef.current[id];
      }, remainingTime);
    }
  }, [debounceTime]);
  
  /**
   * تنظيف جميع المؤقتات عند إزالة المكون
   */
  const cleanup = useCallback(() => {
    Object.values(timerRef.current).forEach(timer => clearTimeout(timer));
    timerRef.current = {};
  }, []);
  
  return { debouncedNotify, cleanup };
};
