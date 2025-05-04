
import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { useAuth } from '@/contexts/AuthContext';
import { notification, NotificationIds } from "@/utils/notification";
import { saveBusinessInfo } from "@/services/businessInfoSupabase";
import { DEFAULT_BUSINESS_INFO } from "@/types/business-info";

interface BusinessDataState {
  businessInfo: BusinessInformation | null;
  isLoading: boolean;
  lastSavedAt: Date | null;
  savingInProgress: boolean;
  saveAttempts: number;
  saveErrors: number;
}

interface BusinessDataContextType extends BusinessDataState {
  setBusinessInfo: (info: BusinessInformation) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  saveAllData: (updatedInfo?: BusinessInformation) => Promise<boolean>;
  setIsLoading: (isLoading: boolean) => void;
  initializeDefaultBusinessInfo: () => BusinessInformation;
  resetSaveErrors: () => void;
}

const BusinessDataContext = createContext<BusinessDataContextType | undefined>(undefined);

export const BusinessDataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [state, setState] = useState<BusinessDataState>({
    businessInfo: null,
    isLoading: true,
    lastSavedAt: null,
    savingInProgress: false,
    saveAttempts: 0,
    saveErrors: 0
  });
  
  // Debug mode for development
  const DEBUG = false;

  // Set entire business info
  const setBusinessInfo = useCallback((info: BusinessInformation) => {
    if (DEBUG) console.log("🔄 Setting complete business info:", info);
    
    setState(prev => ({ ...prev, businessInfo: info }));
    
    // Save to localStorage for persistence
    if (user) {
      try {
        localStorage.setItem(`business_info_${user.id}`, JSON.stringify(info));
        if (DEBUG) console.log("💾 Saved to localStorage");
      } catch (error) {
        console.error("Error saving to localStorage:", error);
      }
    }
  }, [user, DEBUG]);

  // Update a specific field in business info with retry logic and improved error handling
  const updateBusinessInfo = useCallback(async (field: keyof BusinessInformation, data: any) => {
    if (DEBUG) console.log(`🔄 Updating business info field: ${field as string}`, data);
    
    return new Promise<void>((resolve, reject) => {
      setState(prev => {
        if (!prev.businessInfo) {
          if (DEBUG) console.log("❌ Cannot update - no business info exists");
          reject(new Error("No business info exists to update"));
          return prev;
        }
        
        try {
          // Create updated business info object
          const updatedInfo = { 
            ...prev.businessInfo, 
            [field]: data 
          };
          
          // Save to localStorage
          if (user) {
            try {
              localStorage.setItem(`business_info_${user.id}`, JSON.stringify(updatedInfo));
              if (DEBUG) console.log("💾 Updated field saved to localStorage");
            } catch (storageError) {
              console.error("Error saving to localStorage:", storageError);
            }
          }
          
          if (DEBUG) console.log("✅ Business info field updated successfully");
          
          // Return updated state
          resolve();
          return {
            ...prev,
            businessInfo: updatedInfo
          };
        } catch (error) {
          console.error(`Error updating ${field as string} field:`, error);
          reject(error);
          return {
            ...prev,
            saveErrors: prev.saveErrors + 1
          };
        }
      });
    });
  }, [user, DEBUG]);

  // Reset save errors counter
  const resetSaveErrors = useCallback(() => {
    setState(prev => ({ ...prev, saveErrors: 0 }));
  }, []);

  // Initialize default business info
  const initializeDefaultBusinessInfo = useCallback(() => {
    const defaultInfo = DEFAULT_BUSINESS_INFO;
    setBusinessInfo(defaultInfo);
    setState(prev => ({ ...prev, isLoading: false }));
    
    notification.success("تم تهيئة البيانات الافتراضية", {
      description: "لم نتمكن من العثور على بيانات محفوظة، تم تهيئة بيانات افتراضية"
    });
    
    return defaultInfo;
  }, [setBusinessInfo]);

  // Save all business data with enhanced error handling
  const saveAllData = useCallback(async (updatedInfo?: BusinessInformation): Promise<boolean> => {
    try {
      setState(prev => ({ ...prev, isLoading: true, savingInProgress: true, saveAttempts: prev.saveAttempts + 1 }));
      const dataToSave = updatedInfo || state.businessInfo;
      
      if (!dataToSave) {
        throw new Error("No data to save");
      }
      
      // Save to localStorage first as a backup
      if (user) {
        try {
          localStorage.setItem(`business_info_${user.id}`, JSON.stringify(dataToSave));
          if (DEBUG) console.log("💾 All data saved to localStorage");
        } catch (storageError) {
          console.error("Error saving to localStorage:", storageError);
        }
      }
      
      if (!user) {
        notification.warning("لم يتم تسجيل الدخول", {
          description: "تم حفظ البيانات محلياً فقط، قم بتسجيل الدخول لحفظها على السيرفر"
        });
        setState(prev => ({ ...prev, isLoading: false, savingInProgress: false }));
        return true;
      }
      
      // Try saving to server with retry logic
      const maxRetries = 2;
      let retries = 0;
      let success = false;
      
      while (!success && retries <= maxRetries) {
        try {
          if (DEBUG) console.log(`💾 Attempt ${retries + 1} to save to server`);
          const result = await saveBusinessInfo(user.id, dataToSave);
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
        setState(prev => ({ 
          ...prev, 
          isLoading: false,
          savingInProgress: false,
          lastSavedAt: new Date()
        }));
        return true;
      } else {
        // Save failed after retries
        setState(prev => ({ 
          ...prev, 
          isLoading: false,
          savingInProgress: false,
          saveErrors: prev.saveErrors + 1
        }));
        return false;
      }
    } catch (error) {
      console.error("Error in saveAllData:", error);
      setState(prev => ({ 
        ...prev, 
        isLoading: false,
        savingInProgress: false,
        saveErrors: prev.saveErrors + 1
      }));
      return false;
    }
  }, [state.businessInfo, user, DEBUG]);

  // Set loading state
  const setIsLoading = useCallback((isLoading: boolean) => {
    setState(prev => ({ ...prev, isLoading }));
  }, []);
  
  // Auto-retry if we have save errors
  useEffect(() => {
    if (state.saveErrors > 0 && state.saveErrors < 3 && !state.savingInProgress) {
      const retryTimeout = setTimeout(() => {
        if (DEBUG) console.log(`🔄 Auto-retry saving (error count: ${state.saveErrors})`);
        saveAllData();
      }, 5000); // Retry after 5 seconds
      
      return () => clearTimeout(retryTimeout);
    }
    
    // Show persistent error if we have multiple save errors
    if (state.saveErrors >= 3 && !state.savingInProgress) {
      notification.error("مشكلة في حفظ البيانات", {
        id: NotificationIds.DATA_LOADED, // Using an existing notification ID instead of PERSISTENT_SAVE_ERROR
        description: "هناك مشكلة مستمرة في حفظ البيانات. يرجى التحقق من اتصالك بالإنترنت وتحديث الصفحة.",
        duration: 0 // Persistent notification
      });
    }
  }, [state.saveErrors, state.savingInProgress, saveAllData, DEBUG]);

  return (
    <BusinessDataContext.Provider
      value={{
        ...state,
        setBusinessInfo,
        updateBusinessInfo,
        saveAllData,
        setIsLoading,
        initializeDefaultBusinessInfo,
        resetSaveErrors
      }}
    >
      {children}
    </BusinessDataContext.Provider>
  );
};

export const useBusinessData = () => {
  const context = useContext(BusinessDataContext);
  
  if (context === undefined) {
    throw new Error("useBusinessData must be used within a BusinessDataProvider");
  }
  
  return context;
};
