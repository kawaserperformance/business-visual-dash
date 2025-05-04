
import { useCallback, useRef } from 'react';
import { notification } from '@/utils/notification';
import { BusinessInformation } from "@/types/business-info";

interface UseDataRefreshOptions {
  refreshData: () => Promise<void>;
  setIsLoading: (loading: boolean) => void;
}

export const useDataRefresh = ({
  refreshData,
  setIsLoading
}: UseDataRefreshOptions) => {
  // Use ref to track if refresh is already in progress
  const isRefreshingRef = useRef(false);
  
  // Enhanced wrapper for refreshData with better error handling
  const enhancedRefreshData = useCallback(async (): Promise<void> => {
    // Skip refresh if already in progress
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

  return {
    enhancedRefreshData,
    isRefreshingRef
  };
};
