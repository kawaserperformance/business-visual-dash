
import { toast } from "sonner";
import { NotificationOptions } from "./types";
import { notificationTracker } from "./notificationTracker";

export const notificationUtils = {
  /**
   * Dismiss a notification by ID
   */
  dismiss: (toastId: string) => {
    notificationTracker.remove(toastId);
    toast.dismiss(toastId);
  },
  
  /**
   * Update an existing notification
   */
  update: (toastId: string, message: string, options?: NotificationOptions) => {
    if (notificationTracker.exists(toastId)) {
      const existing = notificationTracker.get(toastId)!;
      existing.timestamp = Date.now();
    }
    
    // Dismiss the old toast and create a new one with the same ID
    toast.dismiss(toastId);
    
    return toast(message, { 
      ...options, 
      id: toastId 
    });
  },
  
  /**
   * Promise notification helper
   */
  promise: <T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: (data: T) => string;
      error: (error: Error) => string;
    },
    options?: NotificationOptions
  ) => {
    const id = options?.id || 'promise-notification';
    
    // If a notification with this ID is already active and we want to prevent duplicates
    if (options?.preventDuplicates && notificationTracker.exists(id)) {
      // Update the loading state with a new timestamp
      const existing = notificationTracker.get(id)!;
      existing.timestamp = Date.now();
    } else {
      // Register this notification
      notificationTracker.add(id, 'loading');
    }
    
    // Use Sonner's toast.promise function directly
    return toast.promise(promise, {
      ...messages,
      ...options
    });
  },
  
  /**
   * Clear all notifications
   */
  clearAll: () => {
    notificationTracker.clearAll();
    toast.dismiss();
  }
};
