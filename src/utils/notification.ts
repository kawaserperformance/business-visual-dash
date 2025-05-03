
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
}

// Default options
const defaultOptions: NotificationOptions = {
  duration: 5000,
};

// Create a notification manager
export const notification = {
  success: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return toast.success(message, mergedOptions);
  },
  
  error: (message: string, options?: NotificationOptions) => {
    // We use a longer duration for errors by default
    const errorDefaults = { ...defaultOptions, duration: 7000 };
    const mergedOptions = { ...errorDefaults, ...options };
    return toast.error(message, mergedOptions);
  },
  
  warning: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return toast.warning(message, mergedOptions);
  },
  
  info: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return toast.info(message, mergedOptions);
  },
  
  loading: (message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return toast.loading(message, mergedOptions);
  },
  
  // Advanced notification that prevents duplicate messages of the same type
  notify: (type: 'success' | 'error' | 'warning' | 'info', message: string, options?: NotificationOptions) => {
    const id = options?.id || message;
    const existingToast = document.querySelector(`[data-sonner-toast][data-id="${id}"]`);
    
    if (existingToast) {
      // Update existing toast instead of creating a new one
      return toast.dismiss(id);
    }
    
    const mergedOptions = { ...defaultOptions, ...options, id };
    
    switch (type) {
      case 'success':
        return toast.success(message, mergedOptions);
      case 'error':
        return toast.error(message, mergedOptions);
      case 'warning':
        return toast.warning(message, mergedOptions);
      case 'info':
        return toast.info(message, mergedOptions);
    }
  },
  
  // Dismiss a notification by ID
  dismiss: (toastId: string) => {
    toast.dismiss(toastId);
  },
  
  // Update an existing notification
  update: (toastId: string, message: string, options?: NotificationOptions) => {
    const mergedOptions = { ...defaultOptions, ...options };
    return toast(message, { ...mergedOptions, id: toastId });
  },
  
  // Promise notification helper
  promise: <T>(
    promise: Promise<T>,
    messages: {
      loading: string;
      success: (data: T) => string;
      error: (error: Error) => string;
    },
    options?: NotificationOptions
  ) => {
    // Combine the messages object with the options for a single call to toast.promise
    return toast.promise(promise, {
      ...messages,
      ...options
    });
  },
};
