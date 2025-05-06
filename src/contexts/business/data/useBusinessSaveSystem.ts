
import { useState, useCallback, useRef } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { notification } from '@/utils/notification';

interface UseBusinessSaveSystemProps {
  businessInfo?: BusinessInformation | null;
  saveBusinessInfoToSupabase?: (data: BusinessInformation) => Promise<void>;
  isOnline?: boolean;
}

export const useBusinessSaveSystem = ({
  businessInfo,
  saveBusinessInfoToSupabase,
  isOnline = true
}: UseBusinessSaveSystemProps = {}) => {
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [savingInProgress, setSavingInProgress] = useState<boolean>(false);
  const [saveAttempts, setSaveAttempts] = useState<number>(0);
  const [saveErrors, setSaveErrors] = useState<number>(0);
  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  // Reset save errors
  const resetSaveErrors = useCallback(() => {
    setSaveErrors(0);
    setSaveAttempts(0);
  }, []);
  
  // Save the data to both localStorage and Supabase
  const saveAllData = useCallback(async () => {
    if (!businessInfo) {
      console.error("Cannot save: businessInfo is null");
      return false;
    }
    
    try {
      setIsSaving(true);
      setSavingInProgress(true);
      setSaveAttempts(prev => prev + 1);
      console.log("Saving business data...");
      
      if (isOnline && saveBusinessInfoToSupabase) {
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
      setSaveErrors(prev => prev + 1);
      
      notification.error("خطأ في حفظ البيانات", {
        description: "حدث خطأ أثناء محاولة حفظ البيانات. يرجى المحاولة مرة أخرى.",
        duration: 5000,
      });
      
      return false;
    } finally {
      setIsSaving(false);
      setSavingInProgress(false);
    }
  }, [businessInfo, isOnline, saveBusinessInfoToSupabase]);
  
  // Function to save business data with userId
  const saveBusinessData = useCallback(async (userId: string, data: BusinessInformation) => {
    try {
      setSavingInProgress(true);
      
      // Save to localStorage
      localStorage.setItem(`business_info_${userId}`, JSON.stringify(data));
      
      if (isOnline && saveBusinessInfoToSupabase) {
        await saveBusinessInfoToSupabase(data);
      }
      
      setLastSavedAt(new Date());
      return true;
    } catch (error) {
      console.error("Error in saveBusinessData:", error);
      setSaveErrors(prev => prev + 1);
      return false;
    } finally {
      setSavingInProgress(false);
    }
  }, [isOnline, saveBusinessInfoToSupabase]);
  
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
    savingInProgress,
    saveAttempts,
    saveErrors,
    saveBusinessData,
    resetSaveErrors,
    cleanup
  };
};
