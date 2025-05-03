
import { notificationService } from "./notificationService";
import { notificationUtils } from "./notificationUtils";
import { NotificationOptions, NotificationIds } from "./types";
import { notificationTracker } from "./notificationTracker";

// Create a notification manager
export const notification = {
  success: (message: string, options?: NotificationOptions) => {
    return notificationService.notify('success', message, options);
  },
  
  error: (message: string, options?: NotificationOptions) => {
    // We use a longer duration for errors by default
    const errorDefaults = { duration: 7000 };
    const mergedOptions = { ...errorDefaults, ...options };
    return notificationService.notify('error', message, mergedOptions);
  },
  
  warning: (message: string, options?: NotificationOptions) => {
    return notificationService.notify('warning', message, options);
  },
  
  info: (message: string, options?: NotificationOptions) => {
    return notificationService.notify('info', message, options);
  },
  
  loading: (message: string, options?: NotificationOptions) => {
    return notificationService.loading(message, options);
  },
  
  // Pass through the notify method from the service
  notify: notificationService.notify,
  
  // Pass through methods from the utilities
  dismiss: notificationUtils.dismiss,
  update: notificationUtils.update,
  promise: notificationUtils.promise,
  clearAll: notificationUtils.clearAll,
  
  // Add a check for existence
  exists: (id: string): boolean => {
    return notificationTracker.exists(id);
  }
};

// Re-export the notification IDs
export { NotificationIds };
export type { NotificationOptions };
