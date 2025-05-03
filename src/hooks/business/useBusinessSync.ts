
import { useState, useCallback, useRef, useEffect } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { syncBusinessInfo } from '@/services/businessInfoSupabase';
import { useAuth } from '@/contexts/AuthContext';

interface UseBusinessSyncProps {
  businessInfo: BusinessInformation | null;
  setBusinessInfo: (info: BusinessInformation) => void;
  isOnline: boolean;
  hasPendingChanges: boolean;
  setHasPendingChanges: (pending: boolean) => void;
}

export const useBusinessSync = ({
  businessInfo,
  setBusinessInfo,
  isOnline,
  hasPendingChanges,
  setHasPendingChanges
}: UseBusinessSyncProps) => {
  const { user } = useAuth();
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const syncTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Trigger manual sync
  const triggerSync = useCallback(() => {
    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }
    
    if (user) {
      const timeoutId = setTimeout(async () => {
        const syncedData = await syncBusinessInfo(user.id);
        if (syncedData) {
          setBusinessInfo(syncedData);
          setLastSyncedAt(new Date());
          setHasPendingChanges(false);
        }
      }, 500);
      
      syncTimeoutRef.current = timeoutId;
    }
  }, [user, setBusinessInfo, setHasPendingChanges]);
  
  // Clean up sync timers
  useEffect(() => {
    return () => {
      if (syncTimeoutRef.current) {
        clearTimeout(syncTimeoutRef.current);
      }
    };
  }, []);

  // Get data relationships
  const getDataRelationships = useCallback(() => {
    return {
      'basicInfo': ['productsServices', 'marketInfo', 'financialPlan'],
      'productsServices': ['financialPlan', 'marketingStrategy'],
      'marketInfo': ['marketingStrategy', 'financialPlan'],
      'financialPlan': ['productsServices', 'marketingStrategy'],
      'marketingStrategy': ['financialPlan']
    };
  }, []);

  // Auto-sync when online status changes and pending changes exist
  useEffect(() => {
    if (isOnline && hasPendingChanges) {
      triggerSync();
    }
  }, [isOnline, hasPendingChanges, triggerSync]);

  return {
    lastSyncedAt,
    triggerSync,
    getDataRelationships
  };
};
