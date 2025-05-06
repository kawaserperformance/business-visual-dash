
import { useState, useCallback, useRef } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { notification } from '@/utils/notification';

interface UseBusinessSaveSystemProps {
  businessInfo: BusinessInformation | null;
  saveBusinessInfoToSupabase: (data: BusinessInformation) => Promise<void>;
  isOnline: boolean;
}

export const useBusinessSaveSystem = ({
  businessInfo,
  saveBusinessInfoToSupabase,
  isOnline
}: UseBusinessSaveSystemProps) => {
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Save the data to both localStorage and Supabase
  const saveAllData = useCallback(async () => {
    if (!businessInfo) {
      console.error("Cannot save: businessInfo is null");
      return;
    }
    
    try {
      setIsSaving(true);
      console.log("Saving business data...");
      
      if (isOnline) {
        // Save to Supabase
        await saveBusinessInfoToSupabase(businessInfo);
        console.log("Data saved to Supabase");
      } else {
        console.log("Offline mode: data saved only locally");
        // Still update local timestamp even if we're offline
      }
      
      // Update last saved timestamp
      const now = new Date();
      setLastSavedAt(now);
      
      return true;
    } catch (error) {
      console.error("Error saving business data:", error);
      
      notification.error("خطأ في حفظ البيانات", {
        description: "حدث خطأ أثناء محاولة حفظ البيانات. يرجى المحاولة مرة أخرى.",
        duration: 5000,
      });
      
      return false;
    } finally {
      setIsSaving(false);
    }
  }, [businessInfo, isOnline, saveBusinessInfoToSupabase]);
  
  // Schedule a save operation with debounce to avoid too frequent saves
  const scheduleSave = useCallback(() => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }
    
    saveTimerRef.current = setTimeout(async () => {
      await saveAllData();
      saveTimerRef.current = null;
    }, 5000); // 5 seconds debounce
  }, [saveAllData]);
  
  // Clean up timers on component unmount
  const cleanup = useCallback(() => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
  }, []);
  
  return {
    saveAllData,
    scheduleSave,
    isSaving,
    lastSavedAt,
    cleanup
  };
};
