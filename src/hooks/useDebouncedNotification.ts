import { useState, useCallback, useRef } from 'react';
import { notification } from '@/utils/notification';
import type { NotificationOptions } from '@/utils/notification';

// Type for notification identifiers
type NotificationId = string;

// Type for debounced notification queue
interface NotificationQueueItem {
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  id?: NotificationId;
  options?: NotificationOptions;
  timestamp: number;
}

export const useDebouncedNotification = (debounceTime: number = 1000) => {
  // Queue for notifications to be shown
  const notificationQueueRef = useRef<NotificationQueueItem[]>([]);
  // Debounce timer reference
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  // Last notification times to prevent duplicates
  const lastNotificationTimesRef = useRef<Record<string, number>>({});
  
  // Process the notification queue
  const processQueue = useCallback(() => {
    const now = Date.now();
    const queue = notificationQueueRef.current;
    
    // Show the most recent notification of each type
    const uniqueNotifications: Record<string, NotificationQueueItem> = {};
    
    // Process notifications in chronological order
    queue.forEach(item => {
      const key = item.id || item.type;
      // Keep the most recent notification for each key
      if (!uniqueNotifications[key] || item.timestamp > uniqueNotifications[key].timestamp) {
        uniqueNotifications[key] = item;
      }
    });
    
    // Show the unique notifications
    Object.values(uniqueNotifications).forEach(item => {
      // Skip if we've recently shown this exact notification
      const lastTime = lastNotificationTimesRef.current[`${item.id}-${item.title}`] || 0;
      if (now - lastTime < 5000) {
        return;
      }
      
      // Show the notification based on type
      switch (item.type) {
        case 'success':
          notification.success(item.title, item.options);
          break;
        case 'error':
          notification.error(item.title, item.options);
          break;
        case 'warning':
          notification.warning(item.title, item.options);
          break;
        case 'info':
          notification.info(item.title, item.options);
          break;
        default:
          break;
      }
      
      // Record the time this notification was shown
      lastNotificationTimesRef.current[`${item.id}-${item.title}`] = now;
    });
    
    // Clear the queue
    notificationQueueRef.current = [];
  }, []);
  
  // Debounced notification function
  const debouncedNotify = useCallback((
    type: 'success' | 'error' | 'warning' | 'info',
    title: string,
    id?: NotificationId,
    options?: NotificationOptions
  ) => {
    // Add to queue
    notificationQueueRef.current.push({
      type,
      title,
      id,
      options,
      timestamp: Date.now()
    });
    
    // Clear existing timer
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    
    // Set new timer
    debounceTimerRef.current = setTimeout(() => {
      processQueue();
      debounceTimerRef.current = null;
    }, debounceTime);
  }, [debounceTime, processQueue]);

  // Cleanup function
  const cleanup = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    notificationQueueRef.current = [];
  }, []);

  return {
    debouncedNotify,
    cleanup
  };
};
