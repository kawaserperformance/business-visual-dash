
import { useEffect, useRef, useState } from 'react';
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
  // Add state to track if initial data has been loaded
  const [initialDataLoaded, setInitialDataLoaded] = useState(false);
  
  // Setup data sync on user change with debouncing
  useEffect(() => {
    // Skip if data is already loading or has been loaded
    if (isRefreshingRef.current || initialDataLoaded) return;
    
    if (userId) {
      console.log("User is authenticated, setting up data sync");
      
      // Mark that loading is in progress
      isRefreshingRef.current = true;
      
      // Setup online/offline listeners - but only once
      const { stopPeriodicSync, stopOnlineListener } = setupOnlineListeners();
      
      // Initial data load with delay to reduce browser load
      const initialLoadTimer = setTimeout(() => {
        refreshData().then(() => {
          console.log("Initial data loaded");
          // Only show notification on first load
          if (!initialDataLoaded) {
            notification.success("تم تحميل البيانات", {
              description: "تم تحميل بيانات النشاط التجاري بنجاح"
            });
          }
          // Remove loading flag and mark initial data as loaded
          isRefreshingRef.current = false;
          setInitialDataLoaded(true);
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
      // Initial load without user - only if data hasn't been loaded yet
      if (!businessInfo && !isLoading && !initialDataLoaded) {
        // Mark that loading is in progress
        isRefreshingRef.current = true;
        
        refreshData().then(() => {
          // Remove loading flag and mark initial data as loaded
          isRefreshingRef.current = false;
          setInitialDataLoaded(true);
        }).catch(err => {
          console.error("Error loading default data:", err);
          // Remove loading flag even in case of error
          isRefreshingRef.current = false;
        });
      }
    }
  }, [userId, refreshData, setupOnlineListeners, businessInfo, isLoading, isRefreshingRef, initialDataLoaded]);
};
