
import { toast } from "sonner";

/**
 * Interface for notification options
 */
export interface NotificationOptions {
  id?: string;
  description?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
  [key: string]: any;
}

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
    return toast(title, options);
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

/**
 * معرفات الإشعارات المستخدمة في التطبيق
 */
export const NotificationIds = {
  AUTO_SAVE: "auto-save-notification",
  MANUAL_SAVE: "manual-save-notification",
  SYNC_DATA: "sync-data-notification",
  OFFLINE_MODE: "offline-mode-notification",
  CONNECTION_RESTORED: "connection-restored-notification",
  DATA_LOADED: "data-loaded-notification"
};
