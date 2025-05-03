
import { useRef, useCallback } from 'react';
import { NotificationIds } from '@/utils/notification';

export function useDebouncedNotification(_timeout?: number) {
  const debouncedNotify = useCallback((..._args: any[]) => {
    return () => {};
  }, []);
  
  const cleanup = useCallback(() => {}, []);
  
  return { 
    debouncedNotify, 
    cleanup, 
    notificationIds: NotificationIds 
  };
}

