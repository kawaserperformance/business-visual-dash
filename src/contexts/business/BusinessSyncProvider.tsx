
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useBusinessData } from './BusinessDataProvider';
import { useBusinessCalculations } from './BusinessCalculationsProvider';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinessSync as useBusinessSyncHook } from '@/hooks/business/useBusinessSync';
import { useBusinessOnlineStatus } from '@/hooks/business/useBusinessOnlineStatus';
import { useBusinessDataOperations } from '@/hooks/business/useBusinessData';
import { notification } from '@/utils/notification';

interface BusinessSyncState {
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
}

interface BusinessSyncContextType extends BusinessSyncState {
  refreshData: () => Promise<void>;
  triggerSync: () => void;
  getDataRelationships: () => any;
  setHasPendingChanges: (hasPendingChanges: boolean) => void;
}

const BusinessSyncContext = createContext<BusinessSyncContextType | undefined>(undefined);

export const BusinessSyncProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const { 
    businessInfo, 
    setBusinessInfo, 
    setIsLoading, 
    isLoading, 
    initializeDefaultBusinessInfo
  } = useBusinessData();
  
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
    getDataRelationships 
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

  // Setup data sync on user change
  useEffect(() => {
    if (user) {
      console.log("User is authenticated, setting up data sync");
      
      // Setup online/offline listeners
      const { stopPeriodicSync, stopOnlineListener } = setupOnlineListeners();
      
      // Initial data load
      refreshData().then(() => {
        console.log("Initial data loaded");
        notification.success("تم تحميل البيانات", {
          description: "تم تحميل بيانات النشاط التجاري بنجاح"
        });
      }).catch(err => {
        console.error("Error loading initial data:", err);
      });
      
      return () => {
        stopPeriodicSync();
        stopOnlineListener();
      };
    } else {
      console.log("No authenticated user, loading default data");
      // Initial load without user
      refreshData().catch(err => {
        console.error("Error loading default data:", err);
      });
    }
  }, [user?.id, refreshData, setupOnlineListeners]);

  // Update lastSyncedAt from the hook
  useEffect(() => {
    if (lastSyncedAt) {
      setState(prev => ({ ...prev, lastSyncedAt }));
    }
  }, [lastSyncedAt]);

  // Modified wrapper for refreshData to better handle errors and provide feedback
  const enhancedRefreshData = useCallback(async () => {
    try {
      console.log("Refreshing business data...");
      setIsLoading(true);
      await refreshData();
      console.log("Data refreshed successfully");
      notification.success("تم تحديث البيانات", {
        description: "تم تحديث بيانات النشاط التجاري بنجاح"
      });
      return true;
    } catch (error) {
      console.error("Error refreshing data:", error);
      notification.error("خطأ في تحديث البيانات", {
        description: "حدث خطأ أثناء تحديث البيانات، يرجى المحاولة مرة أخرى"
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [refreshData, setIsLoading]);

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

export const useBusinessSync = () => {
  const context = useContext(BusinessSyncContext);
  
  if (context === undefined) {
    throw new Error("useBusinessSync must be used within a BusinessSyncProvider");
  }
  
  return context;
};
