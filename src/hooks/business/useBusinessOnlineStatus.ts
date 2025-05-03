
import { useCallback, useEffect } from 'react';
import { setupPeriodicSync, setupOnlineListener } from '@/services/businessInfoSupabase';

interface UseBusinessOnlineStatusProps {
  userId: string | undefined;
  setIsOnline: (online: boolean) => void;
  setLastSyncedAt: (time: Date) => void;
  setHasPendingChanges: (pending: boolean) => void;
  triggerSync: () => void;
}

export const useBusinessOnlineStatus = ({
  userId,
  setIsOnline,
  setLastSyncedAt,
  setHasPendingChanges,
  triggerSync
}: UseBusinessOnlineStatusProps) => {
  // Setup online/offline listeners
  const setupOnlineListeners = useCallback(() => {
    if (!userId) return { stopPeriodicSync: () => {}, stopOnlineListener: () => {} };
    
    // Setup periodic sync
    const stopPeriodicSync = setupPeriodicSync(userId, (newSyncTime) => {
      setLastSyncedAt(newSyncTime);
      setHasPendingChanges(false);
    });
    
    // Setup online/offline listener
    const stopOnlineListener = setupOnlineListener(userId, (online) => {
      setIsOnline(online);
    });
    
    return { stopPeriodicSync, stopOnlineListener };
  }, [userId, setIsOnline, setLastSyncedAt, setHasPendingChanges]);

  return {
    setupOnlineListeners
  };
};
