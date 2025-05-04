
import { toast } from "sonner";
import { NotificationOptions } from "./types";
import { notificationTracker } from "./notificationTracker";

// Throttling mechanism to prevent too many notifications
const throttleMap = new Map<string, number>();
const THROTTLE_INTERVAL = 5000; // 5 seconds between similar notifications

// Default options
const defaultOptions: NotificationOptions = {
  duration: 5000,
  preventDuplicates: true,
  updateExisting: true,
};

// Core notification functions
export const notificationService = {
  /**
   * Create a new notification or update an existing one
   */
  notify: (type: 'success' | 'error' | 'warning' | 'info', message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    const id = mergedOptions.id || message;
    
    // Throttle check - prevent too many notifications of the same type
    const now = Date.now();
    const lastNotificationTime = throttleMap.get(id) || 0;
    if (now - lastNotificationTime < THROTTLE_INTERVAL) {
      console.log(`Notification throttled: ${id}`);
      return null; // Skip this notification due to throttling
    }
    
    // Update throttle timestamp
    throttleMap.set(id, now);
    
    // Check if we should prevent duplicates and if a toast with this ID already exists
    if (mergedOptions.preventDuplicates && notificationTracker.exists(id)) {
      const existing = notificationTracker.get(id)!;
      
      // If we want to increment a counter for repeated notifications
      if (mergedOptions.incrementCounter) {
        existing.count += 1;
        const updatedMessage = `${message} (${existing.count})`;
        
        if (mergedOptions.updateExisting) {
          // Update the existing notification by dismissing and recreating
          existing.timestamp = Date.now();
          toast.dismiss(id);
          return toast[type](updatedMessage, {
            id,
            description: mergedOptions.description,
            action: mergedOptions.action,
            duration: mergedOptions.duration,
            onDismiss: mergedOptions.onDismiss,
            onAutoClose: mergedOptions.onAutoClose,
          });
        }
      }
      
      // If we want to update the existing notification without a counter
      if (mergedOptions.updateExisting) {
        existing.timestamp = Date.now();
        // Dismiss and recreate the toast instead of updating
        toast.dismiss(id);
        return toast[type](message, {
          id,
          description: mergedOptions.description,
          action: mergedOptions.action,
          duration: mergedOptions.duration,
          onDismiss: mergedOptions.onDismiss,
          onAutoClose: mergedOptions.onAutoClose,
        });
      }
      
      // If not updating, dismiss the existing notification first
      toast.dismiss(id);
    }
    
    // Store the notification in our tracking system
    notificationTracker.add(id, type);
    
    // Create a function to cleanup the notification from our tracking when dismissed
    const onDismissWrapper = () => {
      notificationTracker.remove(id);
      if (mergedOptions.onDismiss) {
        mergedOptions.onDismiss();
      }
    };
    
    // Create a new toast using Sonner
    return toast[type](message, {
      id,
      description: mergedOptions.description,
      action: mergedOptions.action,
      duration: mergedOptions.duration,
      onDismiss: onDismissWrapper,
      onAutoClose: mergedOptions.onAutoClose,
    });
  },
  
  /**
   * Display a loading notification
   */
  loading: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    const id = mergedOptions.id || message;
    
    // Don't show loading notifications if one with the same ID is already active
    if (notificationTracker.exists(id)) {
      return null;
    }
    
    // Add to tracking
    notificationTracker.add(id, 'loading');
    
    // Create a function to cleanup the notification from our tracking when dismissed
    const onDismissWrapper = () => {
      notificationTracker.remove(id);
      if (mergedOptions.onDismiss) {
        mergedOptions.onDismiss();
      }
    };
    
    return toast.loading(message, {
      id,
      description: mergedOptions.description,
      duration: mergedOptions.duration,
      onDismiss: onDismissWrapper,
    });
  }
};
