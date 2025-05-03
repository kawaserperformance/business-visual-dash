
import { useState, useRef, useCallback } from "react";
import { notification, NotificationIds } from "@/utils/notification";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useBusinessSave = () => {
  const [lastSaveTime, setLastSaveTime] = useState<Date | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const { 
    saveAllData, 
    isOnline,
    businessInfo 
  } = useBusinessContext();

  // Handle save with debouncing to prevent frequent saves
  const handleSave = useCallback(async () => {
    if (!businessInfo) return;
    
    // Clear any existing save timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    try {
      // Show loading indicator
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
    
    // Clear any existing save timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    // Create a new timeout
    saveTimeoutRef.current = setTimeout(async () => {
      try {
        await saveAllData();
        setLastSaveTime(new Date());
      } catch (error) {
        console.error("Auto-save failed:", error);
      }
    }, 30000); // Auto-save after 30 seconds of inactivity
    
  }, [businessInfo, saveAllData]);

  // Clean up timeouts
  const cleanup = useCallback(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
      saveTimeoutRef.current = null;
    }
  }, []);

  return {
    handleSave,
    scheduleAutoSave,
    lastSaveTime,
    cleanup
  };
};
