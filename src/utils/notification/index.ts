
import { toast } from "sonner";
import { NotificationOptions, NotificationIds } from "./types";

/**
 * مساعد لإظهار الإشعارات بشكل موحد
 */
export const notification = {
  /**
   * إشعار نجاح
   */
  success: (title: string, options?: NotificationOptions) => {
    return toast.success(title, options);
  },
  
  /**
   * إشعار خطأ
   */
  error: (title: string, options?: NotificationOptions) => {
    return toast.error(title, options);
  },
  
  /**
   * إشعار معلومات
   */
  info: (title: string, options?: NotificationOptions) => {
    return toast.info(title, options);
  },
  
  /**
   * إشعار تحذير
   */
  warning: (title: string, options?: NotificationOptions) => {
    return toast.warning(title, options);
  },
  
  /**
   * إشعار حياد
   */
  neutral: (title: string, options?: NotificationOptions) => {
    return toast.message(title, options);
  },
  
  /**
   * وظيفة موحدة للإشعارات
   */
  notify: (type: 'success' | 'error' | 'warning' | 'info', message: string, options?: NotificationOptions) => {
    switch (type) {
      case 'success':
        return toast.success(message, options);
      case 'error':
        return toast.error(message, options);
      case 'warning':
        return toast.warning(message, options);
      case 'info':
        return toast.info(message, options);
      default:
        return toast(message, options);
    }
  },
  
  /**
   * تحديث إشعار موجود
   */
  update: (id: string, message: string, options?: NotificationOptions) => {
    toast.dismiss(id);
    return toast(message, { ...options, id });
  },
  
  /**
   * إزالة جميع الإشعارات
   */
  clearAll: () => {
    toast.dismiss();
  }
};

// Export NotificationIds for use throughout the application
export { NotificationIds };
export type { NotificationOptions };
