
import { useState, useRef, useCallback, useEffect } from "react";
import { notification, NotificationIds } from "@/utils/notification";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useBusinessSave = () => {
  const [lastSaveTime, setLastSaveTime] = useState<Date | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const saveAttemptCountRef = useRef<number>(0);
  const lastSaveAttemptRef = useRef<number>(0);
  const autoSaveScheduledRef = useRef<boolean>(false);
  
  const { 
    saveAllData, 
    isOnline,
    businessInfo 
  } = useBusinessContext();

  // Handle save with debouncing to prevent frequent saves
  const handleSave = useCallback(async () => {
    if (!businessInfo) return;
    
    // Rate limit saves - prevent more than 3 saves in 20 seconds
    const now = Date.now();
    if (now - lastSaveAttemptRef.current < 20000) {
      saveAttemptCountRef.current++;
      
      if (saveAttemptCountRef.current > 3) {
        console.log("Too many save attempts, throttling");
        return;
      }
    } else {
      // Reset counter if enough time has passed
      saveAttemptCountRef.current = 0;
      lastSaveAttemptRef.current = now;
    }
    
    // Clear any existing save timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = null;
      autoSaveScheduledRef.current = false;
    }
    
    try {
      // Only show loading notification on manual save, not auto-save
      notification.notify('info', "جاري حفظ البيانات...", {
        id: NotificationIds.MANUAL_SAVE,
        duration: 1000,
      });
      
      // Save the data
      await saveAllData();
      
      // Update last save time
      const now = new Date();
      setLastSaveTime(now);
      
      // Show success message
      notification.success("تم حفظ بيانات النشاط التجاري بنجاح", {
        id: NotificationIds.MANUAL_SAVE,
        duration: 2000,
      });
    } catch (error) {
      const errorMessage = isOnline 
        ? "حدث خطأ أثناء حفظ البيانات على السيرفر" 
        : "تم الحفظ محليًا فقط بسبب عدم وجود اتصال بالإنترنت";
        
      notification.error(errorMessage, {
        id: NotificationIds.MANUAL_SAVE,
        duration: 3000,
      });
      
      console.error("Error saving business data:", error);
    }
  }, [businessInfo, isOnline, saveAllData]);

  // Handle auto-save with delay
  const scheduleAutoSave = useCallback(() => {
    if (!businessInfo) return;
    
    // Skip if already scheduled
    if (autoSaveScheduledRef.current) {
      console.log("Auto-save already scheduled, skipping");
      return;
    }
    
    // Mark that we've scheduled an auto-save
    autoSaveScheduledRef.current = true;
    console.log("Auto-save scheduled");
    
    // Clear any existing save timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    // Create a new timeout
    saveTimeoutRef.current = setTimeout(async () => {
      try {
        console.log("Executing auto-save");
        await saveAllData();
        setLastSaveTime(new Date());
        autoSaveScheduledRef.current = false;
        
        // Auto-save shouldn't generate notifications unless there's an error
      } catch (error) {
        console.error("Auto-save failed:", error);
        autoSaveScheduledRef.current = false;
      }
    }, 30000); // Auto-save after 30 seconds of inactivity
    
  }, [businessInfo, saveAllData]);

  // Clean up timeouts
  const cleanup = useCallback(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = null;
      autoSaveScheduledRef.current = false;
    }
  }, []);
  
  // Clean up on unmount
  useEffect(() => {
    return cleanup;
  }, [cleanup]);

  return {
    handleSave,
    scheduleAutoSave,
    lastSaveTime,
    cleanup
  };
};
