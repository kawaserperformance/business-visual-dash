
import { toast } from "sonner";

// Interface for notification options
export interface NotificationOptions {
  duration?: number;
  id?: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  onDismiss?: () => void;
  onAutoClose?: () => void;
  preventDuplicates?: boolean;
  updateExisting?: boolean;
  incrementCounter?: boolean;
}

// Default options
const defaultOptions: NotificationOptions = {
  duration: 5000,
  preventDuplicates: true,
  updateExisting: true,
};

// Active notifications tracking
interface ActiveNotification {
  id: string;
  type: string;
  count: number;
  timestamp: number;
}

// Keep track of active notifications
const activeNotifications = new Map<string, ActiveNotification>();

// Notification IDs for common operations
export const NotificationIds = {
  AUTO_SAVE: "auto-save-notification",
  MANUAL_SAVE: "manual-save-notification",
  SYNC_DATA: "sync-data-notification",
  OFFLINE_MODE: "offline-mode-notification",
  CONNECTION_RESTORED: "connection-restored-notification",
  DATA_LOADED: "data-loaded-notification"
};

// Create a notification manager
export const notification = {
  success: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return notification.notify('success', message, mergedOptions);
  },
  
  error: (message: string, options?: NotificationOptions) => {
    // We use a longer duration for errors by default
    const errorDefaults = { ...defaultOptions, duration: 7000 };
    const mergedOptions = { ...errorDefaults, ...options };
    return notification.notify('error', message, mergedOptions);
  },
  
  warning: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return notification.notify('warning', message, mergedOptions);
  },
  
  info: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return notification.notify('info', message, mergedOptions);
  },
  
  loading: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return toast.loading(message, mergedOptions);
  },
  
  // Advanced notification that prevents duplicate messages and can update existing ones
  notify: (type: 'success' | 'error' | 'warning' | 'info', message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    const id = mergedOptions.id || message;
    
    // Check if we should prevent duplicates and if a toast with this ID already exists
    if (mergedOptions.preventDuplicates && activeNotifications.has(id)) {
      const existing = activeNotifications.get(id)!;
      
      // If we want to increment a counter for repeated notifications
      if (mergedOptions.incrementCounter) {
        existing.count += 1;
        const updatedMessage = `${message} (${existing.count})`;
        
        if (mergedOptions.updateExisting) {
          // Update the existing notification
          existing.timestamp = Date.now();
          // Instead of using toast.update, we'll dismiss and create a new one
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
    activeNotifications.set(id, {
      id,
      type,
      count: 1,
      timestamp: Date.now()
    });
    
    // Create a function to cleanup the notification from our tracking when dismissed
    const onDismissWrapper = () => {
      activeNotifications.delete(id);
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
  
  // Dismiss a notification by ID
  dismiss: (toastId: string) => {
    activeNotifications.delete(toastId);
    toast.dismiss(toastId);
  },
  
  // Update an existing notification
  update: (toastId: string, message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    if (activeNotifications.has(toastId)) {
      activeNotifications.get(toastId)!.timestamp = Date.now();
    }
    // Dismiss the old toast and create a new one with the same ID
    toast.dismiss(toastId);
    return toast(message, { ...mergedOptions, id: toastId });
  },
  
  // Promise notification helper with debouncing capability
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
    if (options?.preventDuplicates && activeNotifications.has(id)) {
      // Update the loading state with a new timestamp
      activeNotifications.get(id)!.timestamp = Date.now();
    } else {
      // Register this notification
      activeNotifications.set(id, {
        id,
        type: 'loading',
        count: 1,
        timestamp: Date.now()
      });
    }
    
    // Use toast.promise with the combined options
    return toast.promise(promise, messages, options);
  },
  
  // Clear all notifications
  clearAll: () => {
    activeNotifications.clear();
    toast.dismiss();
  },
  
  // Check if a notification with given ID exists
  exists: (id: string): boolean => {
    return activeNotifications.has(id);
  }
};
