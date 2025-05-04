
import React, { useState, useEffect, useCallback } from 'react';
import { useBusinessCalculations } from './BusinessCalculationsProvider';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinessSync as useBusinessSyncHook } from '@/hooks/business/useBusinessSync';
import { useBusinessOnlineStatus } from '@/hooks/business/useBusinessOnlineStatus';
import { useBusinessDataOperations } from '@/hooks/business/useBusinessData';
import { BusinessSyncState, BusinessSyncProviderProps } from './sync/types';
import BusinessSyncContext from './sync/BusinessSyncContext';
import { useDataRefresh } from './sync/useDataRefresh';
import { useInitialDataLoading } from './sync/useInitialDataLoading';

export const BusinessSyncProvider = ({ 
  children, 
  businessInfo, 
  setBusinessInfo, 
  isLoading, 
  setIsLoading, 
  initializeDefaultBusinessInfo 
}: BusinessSyncProviderProps) => {
  const { user } = useAuth();
  const { updateBusinessParams } = useBusinessCalculations();
  
  // State for sync status
  const [state, setState] = useState<BusinessSyncState>({
    isOnline: navigator.onLine,
    hasPendingChanges: false,
    lastSyncedAt: null
  });
  
  // Set online state
  const setIsOnline = useCallback((online: boolean) => {
    setState(prev => ({ ...prev, isOnline: online }));
  }, []);

  // Set pending changes flag
  const setHasPendingChanges = useCallback((pending: boolean) => {
    setState(prev => ({ ...prev, hasPendingChanges: pending }));
  }, []);
  
  // Set last synced time
  const setLastSyncedAt = useCallback((time: Date) => {
    setState(prev => ({ ...prev, lastSyncedAt: time }));
  }, []);

  // Use the extracted hooks
  const { refreshData } = useBusinessDataOperations({
    userId: user?.id,
    setBusinessInfo,
    businessInfo,
    setIsLoading,
    isLoading,
    initializeDefaultBusinessInfo,
    updateBusinessParams,
    setLastSyncedAt,
    setHasPendingChanges
  });
  
  const { 
    lastSyncedAt,
    triggerSync, 
    getDataRelationships,
    cleanup: cleanupSync
  } = useBusinessSyncHook({
    businessInfo,
    setBusinessInfo,
    isOnline: state.isOnline,
    hasPendingChanges: state.hasPendingChanges,
    setHasPendingChanges
  });
  
  const { setupOnlineListeners } = useBusinessOnlineStatus({
    userId: user?.id,
    setIsOnline,
    setLastSyncedAt,
    setHasPendingChanges,
    triggerSync
  });

  // Use custom hook for data refresh with enhanced error handling
  const { enhancedRefreshData, isRefreshingRef } = useDataRefresh({
    refreshData,
    setIsLoading
  });

  // Use custom hook for initial data loading
  useInitialDataLoading({
    userId: user?.id,
    isRefreshingRef,
    refreshData,
    setupOnlineListeners,
    businessInfo,
    isLoading
  });

  // Update lastSyncedAt from the hook
  useEffect(() => {
    if (lastSyncedAt) {
      setState(prev => ({ ...prev, lastSyncedAt }));
    }
  }, [lastSyncedAt]);
  
  // Cleanup all sync timers and listeners when component unmounts
  useEffect(() => {
    return () => {
      cleanupSync();
    };
  }, [cleanupSync]);

  return (
    <BusinessSyncContext.Provider
      value={{
        ...state,
        refreshData: enhancedRefreshData,
        triggerSync,
        getDataRelationships,
        setHasPendingChanges
      }}
    >
      {children}
    </BusinessSyncContext.Provider>
  );
};

// Re-export the hook from the context file
export { useBusinessSync } from './sync/BusinessSyncContext';
