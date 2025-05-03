
import { useRef, useCallback } from 'react';
import { useDebounce } from '@/hooks/useDebounce';
import { notification, NotificationIds, NotificationOptions } from '@/utils/notification';

export function useDebouncedNotification(delay: number = 1000) {
  const notificationRef = useRef<Record<string, NodeJS.Timeout>>({});
  
  // Debounce notification for operations that might happen frequently
  const debouncedNotify = useCallback((
    type: 'success' | 'error' | 'warning' | 'info',
    message: string,
    id: string,
    options?: NotificationOptions
  ) => {
    // Clear any pending notification with this ID
    if (notificationRef.current[id]) {
      clearTimeout(notificationRef.current[id]);
    }
    
    // Set a timeout to display the notification
    notificationRef.current[id] = setTimeout(() => {
      notification.notify(type, message, {
        id,
        preventDuplicates: true,
        updateExisting: true,
        incrementCounter: true,
        ...options
      });
      delete notificationRef.current[id];
    }, delay);
    
    // Return a function to cancel the notification if needed
    return () => {
      if (notificationRef.current[id]) {
        clearTimeout(notificationRef.current[id]);
        delete notificationRef.current[id];
      }
    };
  }, [delay]);
  
  // Clean up on unmount
  const cleanup = useCallback(() => {
    Object.keys(notificationRef.current).forEach(id => {
      clearTimeout(notificationRef.current[id]);
    });
    notificationRef.current = {};
  }, []);
  
  return { debouncedNotify, cleanup, notificationIds: NotificationIds };
}
