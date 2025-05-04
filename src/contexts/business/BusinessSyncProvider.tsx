
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode, useRef } from 'react';
import { useBusinessCalculations } from './BusinessCalculationsProvider';
import { useAuth } from '@/contexts/AuthContext';
import { useBusinessSync as useBusinessSyncHook } from '@/hooks/business/useBusinessSync';
import { useBusinessOnlineStatus } from '@/hooks/business/useBusinessOnlineStatus';
import { useBusinessDataOperations } from '@/hooks/business/useBusinessData';
import { notification } from '@/utils/notification';
import { BusinessInformation } from "@/types/business-info";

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

// Props to receive from parent provider
interface BusinessSyncProviderProps {
  children: ReactNode;
  businessInfo: BusinessInformation | null;
  setBusinessInfo: (info: BusinessInformation) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  initializeDefaultBusinessInfo: () => BusinessInformation;
}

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
  
  // استخدام useRef لمتابعة حالة التحميل ومنع التحميل المتكرر
  const isRefreshingRef = useRef(false);
  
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

  // Setup data sync on user change with debouncing
  useEffect(() => {
    // منع تحميل البيانات إذا كانت تتحمل بالفعل
    if (isRefreshingRef.current) return;
    
    if (user) {
      console.log("User is authenticated, setting up data sync");
      
      // وضع علامة على أن التحميل قيد التنفيذ
      isRefreshingRef.current = true;
      
      // Setup online/offline listeners
      const { stopPeriodicSync, stopOnlineListener } = setupOnlineListeners();
      
      // Initial data load with delay لتقليل التحميل على المتصفح
      const initialLoadTimer = setTimeout(() => {
        refreshData().then(() => {
          console.log("Initial data loaded");
          notification.success("تم تحميل البيانات", {
            description: "تم تحميل بيانات النشاط التجاري بنجاح"
          });
          // إزالة علامة التحميل
          isRefreshingRef.current = false;
        }).catch(err => {
          console.error("Error loading initial data:", err);
          // إزالة علامة التحميل حتى في حالة الخطأ
          isRefreshingRef.current = false;
        });
      }, 200);
      
      return () => {
        stopPeriodicSync();
        stopOnlineListener();
        clearTimeout(initialLoadTimer);
        isRefreshingRef.current = false;
      };
    } else {
      console.log("No authenticated user, loading default data");
      // Initial load without user
      if (!businessInfo && !isLoading) {
        // وضع علامة على أن التحميل قيد التنفيذ
        isRefreshingRef.current = true;
        
        refreshData().then(() => {
          // إزالة علامة التحميل
          isRefreshingRef.current = false;
        }).catch(err => {
          console.error("Error loading default data:", err);
          // إزالة علامة التحميل حتى في حالة الخطأ
          isRefreshingRef.current = false;
        });
      }
    }
  }, [user?.id, refreshData, setupOnlineListeners, businessInfo, isLoading]);

  // Update lastSyncedAt from the hook
  useEffect(() => {
    if (lastSyncedAt) {
      setState(prev => ({ ...prev, lastSyncedAt }));
    }
  }, [lastSyncedAt]);

  // Modified wrapper for refreshData to better handle errors and provide feedback
  const enhancedRefreshData = useCallback(async (): Promise<void> => {
    // تخطي التحميل إذا كان جاريًا بالفعل
    if (isRefreshingRef.current) {
      console.log("Refresh already in progress, skipping...");
      return;
    }
    
    try {
      console.log("Refreshing business data...");
      isRefreshingRef.current = true;
      setIsLoading(true);
      await refreshData();
      console.log("Data refreshed successfully");
      notification.success("تم تحديث البيانات", {
        description: "تم تحديث بيانات النشاط التجاري بنجاح"
      });
    } catch (error) {
      console.error("Error refreshing data:", error);
      notification.error("خطأ في تحديث البيانات", {
        description: "حدث خطأ أثناء تحديث البيانات، يرجى المحاولة مرة أخرى"
      });
    } finally {
      setIsLoading(false);
      isRefreshingRef.current = false;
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
