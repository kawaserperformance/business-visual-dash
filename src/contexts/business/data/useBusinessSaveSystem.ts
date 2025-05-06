
import { useState, useCallback, useEffect } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { notification, NotificationIds } from "@/utils/notification";
import { saveBusinessInfo } from "@/services/businessInfoSupabase";
import { useBusinessLocalStorage } from './useBusinessLocalStorage';

interface SaveSystemState {
  lastSavedAt: Date | null;
  savingInProgress: boolean;
  saveAttempts: number;
  saveErrors: number;
}

export function useBusinessSaveSystem() {
  const [saveState, setSaveState] = useState<SaveSystemState>({
    lastSavedAt: null,
    savingInProgress: false,
    saveAttempts: 0,
    saveErrors: 0
  });
  
  const { saveToLocalStorage } = useBusinessLocalStorage();
  
  // Debug mode
  const DEBUG = false;

  const resetSaveErrors = useCallback(() => {
    setSaveState(prev => ({ ...prev, saveErrors: 0 }));
  }, []);
  
  // Save business data with retry logic
  const saveBusinessData = useCallback(async (userId: string, dataToSave: BusinessInformation): Promise<boolean> => {
    if (!userId) {
      notification.warning("لم يتم تسجيل الدخول", {
        description: "تم حفظ البيانات محلياً فقط، قم بتسجيل الدخول لحفظها على السيرفر"
      });
      return false;
    }
    
    try {
      setSaveState(prev => ({ 
        ...prev, 
        savingInProgress: true, 
        saveAttempts: prev.saveAttempts + 1 
      }));
      
      // Save to localStorage first as backup
      saveToLocalStorage(userId, dataToSave);
      
      // Try saving to server with retry logic
      const maxRetries = 2;
      let retries = 0;
      let success = false;
      
      while (!success && retries <= maxRetries) {
        try {
          if (DEBUG) console.log(`💾 Attempt ${retries + 1} to save to server`);
          const result = await saveBusinessInfo(userId, dataToSave);
          success = !!result;
          break;
        } catch (error) {
          console.error(`Error saving business data (attempt ${retries + 1}):`, error);
          retries++;
          
          if (retries <= maxRetries) {
            // Wait before retry
            await new Promise(resolve => setTimeout(resolve, 1000));
          }
        }
      }
      
      if (success) {
        if (DEBUG) console.log("✅ Data saved successfully to server");
        setSaveState(prev => ({ 
          ...prev, 
          savingInProgress: false,
          lastSavedAt: new Date(),
          saveErrors: 0
        }));
        return true;
      } else {
        // Save failed after retries
        setSaveState(prev => ({ 
          ...prev, 
          savingInProgress: false,
          saveErrors: prev.saveErrors + 1
        }));
        return false;
      }
    } catch (error) {
      console.error("Error in saveBusinessData:", error);
      setSaveState(prev => ({ 
        ...prev, 
        savingInProgress: false,
        saveErrors: prev.saveErrors + 1
      }));
      return false;
    }
  }, [saveToLocalStorage, DEBUG]);
  
  // Auto-retry system for failed saves
  useEffect(() => {
    if (saveState.saveErrors > 0 && saveState.saveErrors < 3 && !saveState.savingInProgress) {
      const retryTimeout = setTimeout(() => {
        if (DEBUG) console.log(`🔄 Auto-retry saving (error count: ${saveState.saveErrors})`);
        // The actual retry will be triggered by the component using this hook
      }, 5000); // Retry after 5 seconds
      
      return () => clearTimeout(retryTimeout);
    }
    
    // Show persistent error if we have multiple save errors
    if (saveState.saveErrors >= 3 && !saveState.savingInProgress) {
      notification.error("مشكلة في حفظ البيانات", {
        id: NotificationIds.DATA_LOADED,
        description: "هناك مشكلة مستمرة في حفظ البيانات. يرجى التحقق من اتصالك بالإنترنت وتحديث الصفحة.",
        duration: 0 // Persistent notification
      });
    }
  }, [saveState.saveErrors, saveState.savingInProgress, DEBUG]);
  
  return {
    ...saveState,
    saveBusinessData,
    resetSaveErrors
  };
}
