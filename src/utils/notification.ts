
import { toast } from "sonner";

/**
 * مساعد لإظهار الإشعارات بشكل موحد
 */
export const notification = {
  /**
   * إشعار نجاح
   */
  success: (title: string, options?: any) => {
    return toast.success(title, options);
  },
  
  /**
   * إشعار خطأ
   */
  error: (title: string, options?: any) => {
    return toast.error(title, options);
  },
  
  /**
   * إشعار معلومات
   */
  info: (title: string, options?: any) => {
    return toast.info(title, options);
  },
  
  /**
   * إشعار تحذير
   */
  warning: (title: string, options?: any) => {
    return toast.warning(title, options);
  },
  
  /**
   * إشعار حياد
   */
  neutral: (title: string, options?: any) => {
    return toast.message(title, options);
  }
};
