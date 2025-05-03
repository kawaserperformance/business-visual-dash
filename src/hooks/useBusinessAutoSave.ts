
import { useEffect, useRef } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams } from "@/utils/calculationUtils";
import { notification, NotificationIds } from '@/utils/notification';
import { useDebouncedNotification } from './useDebouncedNotification';
import { useDebounce } from './useDebounce';

interface UseBusinessAutoSaveProps {
  businessInfo: BusinessInformation | null;
  isLoading: boolean;
  authLoading: boolean;
  lastSavedAt: Date | null;
  user: any;
  businessParams: BusinessParams;
  saveAllData: () => Promise<void>;
}

export const useBusinessAutoSave = ({
  businessInfo,
  isLoading,
  authLoading,
  lastSavedAt,
  user,
  businessParams,
  saveAllData
}: UseBusinessAutoSaveProps) => {
  const { debouncedNotify } = useDebouncedNotification(2000);
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastParamsRef = useRef<string>(JSON.stringify(businessParams));
  
  // Use debounced parameters to avoid triggering auto-save too frequently
  const debouncedParams = useDebounce(businessParams, 1000);
  
  // Cleanup function for timers
  const cleanup = () => {
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
      autoSaveTimerRef.current = null;
    }
  };
  
  useEffect(() => {
    // Only proceed if we have valid business info and a user
    if (businessInfo && !isLoading && !authLoading && user) {
      // Check if parameters have changed by doing a deep comparison
      const currentParamsString = JSON.stringify(debouncedParams);
      const paramsChanged = currentParamsString !== lastParamsRef.current;
      
      // If there have been changes and we haven't saved in the last 2 minutes
      const shouldAutoSave = 
        (lastSavedAt === null || 
        (new Date().getTime() - lastSavedAt.getTime() > 2 * 60 * 1000)) && 
        paramsChanged;
      
      if (shouldAutoSave) {
        // Update the last params reference
        lastParamsRef.current = currentParamsString;
        
        // Cancel any existing auto-save timer
        cleanup();
        
        // Set a new auto-save timer with a slight delay to batch potential rapid changes
        autoSaveTimerRef.current = setTimeout(async () => {
          try {
            // Show a loading notification
            notification.notify('info', "جارٍ الحفظ التلقائي...", {
              id: NotificationIds.AUTO_SAVE,
              duration: 3000,
            });
            
            await saveAllData();
            
            // Show success notification after successful save
            debouncedNotify('success', "تم الحفظ تلقائيًا", NotificationIds.AUTO_SAVE, {
              description: "تم حفظ التغييرات بنجاح"
            });
          } catch (error) {
            console.error("Auto-save failed:", error);
            
            // Show error notification
            notification.error("فشل الحفظ التلقائي", {
              id: NotificationIds.AUTO_SAVE,
              description: "حدث خطأ أثناء محاولة الحفظ التلقائي"
            });
          }
        }, 5000); // 5 second delay before auto-saving
      }
    }
    
    // Cleanup on unmount
    return cleanup;
  }, [debouncedParams, user?.id, businessInfo, isLoading, authLoading, lastSavedAt]);
};
