
import { toast } from "sonner";
import { NotificationOptions } from "./types";
import { notificationTracker } from "./notificationTracker";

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
    
    // Create a new toast
    switch (type) {
      case 'success':
        return toast.success(message, { ...mergedOptions, onDismiss: onDismissWrapper });
      case 'error':
        return toast.error(message, { ...mergedOptions, onDismiss: onDismissWrapper });
      case 'warning':
        return toast.warning(message, { ...mergedOptions, onDismiss: onDismissWrapper });
      case 'info':
        return toast.info(message, { ...mergedOptions, onDismiss: onDismissWrapper });
    }
  },
  
  /**
   * Display a loading notification
   */
  loading: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    const id = mergedOptions.id || message;
    
    // Add to tracking
    notificationTracker.add(id, 'loading');
    
    return toast.loading(message, mergedOptions);
  }
};
