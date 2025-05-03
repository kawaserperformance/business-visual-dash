
import { useRef, useCallback } from 'react';
import { NotificationIds } from '@/utils/notification';

export function useDebouncedNotification() {
  const debouncedNotify = useCallback(() => {
    return () => {};
  }, []);
  
  const cleanup = useCallback(() => {}, []);
  
  return { 
    debouncedNotify, 
    cleanup, 
    notificationIds: NotificationIds 
  };
}
