
import { useEffect, useRef } from 'react';
import { notification } from '@/utils/notification';

interface UseInitialDataLoadingProps {
  userId?: string;
  isRefreshingRef: React.MutableRefObject<boolean>;
  refreshData: () => Promise<void>;
  setupOnlineListeners: () => {
    stopPeriodicSync: () => void;
    stopOnlineListener: () => void;
  };
  businessInfo: any;
  isLoading: boolean;
}

export const useInitialDataLoading = ({
  userId,
  isRefreshingRef,
  refreshData,
  setupOnlineListeners,
  businessInfo,
  isLoading
}: UseInitialDataLoadingProps) => {
  // Setup data sync on user change with debouncing
  useEffect(() => {
    // Prevent loading data if already loading
    if (isRefreshingRef.current) return;
    
    if (userId) {
      console.log("User is authenticated, setting up data sync");
      
      // Mark that loading is in progress
      isRefreshingRef.current = true;
      
      // Setup online/offline listeners
      const { stopPeriodicSync, stopOnlineListener } = setupOnlineListeners();
      
      // Initial data load with delay to reduce browser load
      const initialLoadTimer = setTimeout(() => {
        refreshData().then(() => {
          console.log("Initial data loaded");
          notification.success("تم تحميل البيانات", {
            description: "تم تحميل بيانات النشاط التجاري بنجاح"
          });
          // Remove loading flag
          isRefreshingRef.current = false;
        }).catch(err => {
          console.error("Error loading initial data:", err);
          // Remove loading flag even in case of error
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
        // Mark that loading is in progress
        isRefreshingRef.current = true;
        
        refreshData().then(() => {
          // Remove loading flag
          isRefreshingRef.current = false;
        }).catch(err => {
          console.error("Error loading default data:", err);
          // Remove loading flag even in case of error
          isRefreshingRef.current = false;
        });
      }
    }
  }, [userId, refreshData, setupOnlineListeners, businessInfo, isLoading, isRefreshingRef]);
};
