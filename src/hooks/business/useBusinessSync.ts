
import { useState, useCallback, useRef } from 'react';
import { notification, NotificationIds } from '@/utils/notification';
import { BusinessInformation } from "@/types/business-info";

interface UseBusinessSyncOptions {
  businessInfo: BusinessInformation | null;
  setBusinessInfo: (info: BusinessInformation | null) => void;
  isOnline: boolean;
  hasPendingChanges: boolean;
  setHasPendingChanges: (hasPendingChanges: boolean) => void;
}

export const useBusinessSync = ({
  businessInfo,
  setBusinessInfo,
  isOnline,
  hasPendingChanges,
  setHasPendingChanges
}: UseBusinessSyncOptions) => {
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  
  // Prevent excessive sync attempts
  const syncTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastSyncAttemptRef = useRef<number>(0);
  const syncInProgressRef = useRef<boolean>(false); // Track if sync is already in progress
  
  // Trigger sync with debounce and rate limiting
  const triggerSync = useCallback(() => {
    // Don't sync if we're already syncing or we've synced recently or no changes to sync
    const now = Date.now();
    if (
      syncInProgressRef.current || 
      now - lastSyncAttemptRef.current < 10000 || // 10 seconds between sync attempts
      !hasPendingChanges || 
      !isOnline
    ) {
      console.log('Sync skipped: already in progress, rate limited, no changes, or offline');
      return;
    }
    
    // Update tracking variables
    lastSyncAttemptRef.current = now;
    syncInProgressRef.current = true;
    
    // Clear any pending sync
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    
    // Only show notification if we actually need to sync
    notification.notify('info', "مزامنة البيانات...", {
      id: NotificationIds.SYNC_DATA,
      duration: 2000,
    });
    
    // Simulate sync completion (in a real app, this would be an actual sync operation)
    syncTimerRef.current = setTimeout(() => {
      if (hasPendingChanges && isOnline) {
        setHasPendingChanges(false);
        setLastSyncedAt(new Date());
        
        notification.success("تمت مزامنة البيانات بنجاح", {
          id: NotificationIds.SYNC_DATA,
          duration: 2000,
        });
      }
      
      // Reset sync in progress flag when complete
      syncInProgressRef.current = false;
      syncTimerRef.current = null;
    }, 1500);
    
  }, [hasPendingChanges, isOnline, setHasPendingChanges]);
  
  // Get data relationships (just a stub for now)
  const getDataRelationships = useCallback(() => {
    return {
      businessInfo,
    };
  }, [businessInfo]);
  
  // Cleanup function to clear any pending sync timers
  const cleanup = useCallback(() => {
    if (syncTimerRef.current) {
      clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    syncInProgressRef.current = false;
  }, []);
  
  return {
    lastSyncedAt,
    triggerSync,
    getDataRelationships,
    cleanup
  };
};
