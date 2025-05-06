
import React, { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { useAuth } from '@/contexts/AuthContext';
import { notification } from "@/utils/notification";
import { DEFAULT_BUSINESS_INFO } from "@/types/business-info";
import { useBusinessLocalStorage } from './data/useBusinessLocalStorage';
import { useBusinessSaveSystem } from './data/useBusinessSaveSystem';

interface BusinessDataState {
  businessInfo: BusinessInformation | null;
  isLoading: boolean;
}

interface BusinessDataContextType extends BusinessDataState {
  setBusinessInfo: (info: BusinessInformation) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  saveAllData: (updatedInfo?: BusinessInformation) => Promise<boolean>;
  setIsLoading: (isLoading: boolean) => void;
  initializeDefaultBusinessInfo: () => BusinessInformation;
  resetSaveErrors: () => void;
  lastSavedAt: Date | null;
  savingInProgress: boolean;
  saveAttempts: number;
  saveErrors: number;
}

const BusinessDataContext = createContext<BusinessDataContextType | undefined>(undefined);

export const BusinessDataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [state, setState] = useState<BusinessDataState>({
    businessInfo: null,
    isLoading: true
  });
  
  const { saveToLocalStorage, loadFromLocalStorage } = useBusinessLocalStorage();
  
  // Initialize the save system hook with empty defaults - properties will be set later
  const { 
    lastSavedAt, 
    savingInProgress, 
    saveAttempts, 
    saveErrors,
    saveBusinessData, 
    resetSaveErrors,
    saveAllData: saveData
  } = useBusinessSaveSystem();
  
  // Set entire business info
  const setBusinessInfo = useCallback((info: BusinessInformation) => {
    setState(prev => ({ ...prev, businessInfo: info }));
    
    // Save to localStorage for persistence
    if (user) {
      saveToLocalStorage(user.id, info);
    }
  }, [user, saveToLocalStorage]);

  // Update a specific field in business info
  const updateBusinessInfo = useCallback(async (field: keyof BusinessInformation, data: any) => {
    return new Promise<void>((resolve, reject) => {
      setState(prev => {
        if (!prev.businessInfo) {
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
            saveToLocalStorage(user.id, updatedInfo);
          }
          
          // Return updated state
          resolve();
          return {
            ...prev,
            businessInfo: updatedInfo
          };
        } catch (error) {
          console.error(`Error updating ${field as string} field:`, error);
          reject(error);
          return prev;
        }
      });
    });
  }, [user, saveToLocalStorage]);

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
      setState(prev => ({ ...prev, isLoading: true }));
      const dataToSave = updatedInfo || state.businessInfo;
      
      if (!dataToSave) {
        throw new Error("No data to save");
      }
      
      if (!user) {
        notification.warning("لم يتم تسجيل الدخول", {
          description: "تم حفظ البيانات محلياً فقط، قم بتسجيل الدخول لحفظها على السيرفر"
        });
        setState(prev => ({ ...prev, isLoading: false }));
        return true;
      }
      
      const success = await saveBusinessData(user.id, dataToSave);
      setState(prev => ({ ...prev, isLoading: false }));
      return success;
      
    } catch (error) {
      console.error("Error in saveAllData:", error);
      setState(prev => ({ ...prev, isLoading: false }));
      return false;
    }
  }, [state.businessInfo, user, saveBusinessData]);

  // Set loading state
  const setIsLoading = useCallback((isLoading: boolean) => {
    setState(prev => ({ ...prev, isLoading }));
  }, []);
  
  return (
    <BusinessDataContext.Provider
      value={{
        ...state,
        lastSavedAt,
        savingInProgress,
        saveAttempts,
        saveErrors,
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
