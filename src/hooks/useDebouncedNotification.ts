
import { useRef, useCallback, useEffect } from 'react';
import { notification, NotificationIds, NotificationOptions } from '@/utils/notification';

export function useDebouncedNotification(delay: number = 1000) {
  const notificationRef = useRef<Record<string, NodeJS.Timeout>>({});
  const notificationCountRef = useRef<Record<string, number>>({});
  
  // Debounce notification for operations that might happen frequently
  const debouncedNotify = useCallback((
    type: 'success' | 'error' | 'warning' | 'info',
    message: string,
    id: string,
    options?: NotificationOptions
  ) => {
    // Track notification count
    if (!notificationCountRef.current[id]) {
      notificationCountRef.current[id] = 0;
    }
    
    // Limit notifications to prevent excessive requests
    if (notificationCountRef.current[id] > 5) {
      console.log(`Suppressing excessive notification: ${id}`);
      return () => {}; // Return empty cleanup function
    }
    
    notificationCountRef.current[id]++;
    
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
      
      // Reset counter after notification is shown
      setTimeout(() => {
        notificationCountRef.current[id] = 0;
      }, 5000);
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
    notificationCountRef.current = {};
  }, []);
  
  // Ensure cleanup on component unmount
  useEffect(() => {
    return cleanup;
  }, [cleanup]);
  
  return { debouncedNotify, cleanup, notificationIds: NotificationIds };
}
