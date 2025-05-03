
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { useAuth } from '@/contexts/AuthContext';
import { notification, NotificationIds } from "@/utils/notification";
import { saveBusinessInfo } from "@/services/businessInfoSupabase";
import { DEFAULT_BUSINESS_INFO } from "@/types/business-info";

interface BusinessDataState {
  businessInfo: BusinessInformation | null;
  isLoading: boolean;
  lastSavedAt: Date | null;
}

interface BusinessDataContextType extends BusinessDataState {
  setBusinessInfo: (info: BusinessInformation) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  saveAllData: (updatedInfo?: BusinessInformation) => Promise<boolean>;
  setIsLoading: (isLoading: boolean) => void;
  initializeDefaultBusinessInfo: () => BusinessInformation;
}

const BusinessDataContext = createContext<BusinessDataContextType | undefined>(undefined);

export const BusinessDataProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [state, setState] = useState<BusinessDataState>({
    businessInfo: null,
    isLoading: true,
    lastSavedAt: null
  });

  // Set entire business info
  const setBusinessInfo = useCallback((info: BusinessInformation) => {
    setState(prev => ({ ...prev, businessInfo: info }));
    
    // Save to localStorage for persistence
    if (user) {
      localStorage.setItem(`business_info_${user.id}`, JSON.stringify(info));
    }
  }, [user]);

  // Update a specific field in business info
  const updateBusinessInfo = useCallback(async (field: keyof BusinessInformation, data: any) => {
    setState(prev => {
      if (!prev.businessInfo) return prev;
      
      const updated = { 
        ...prev,
        businessInfo: {
          ...prev.businessInfo, 
          [field]: data 
        }
      };
      
      // Save to localStorage
      if (user) {
        localStorage.setItem(`business_info_${user.id}`, JSON.stringify(updated.businessInfo));
      }
      
      return updated;
    });
    
    // Log activity could be implemented here if needed
    console.log(`Updated ${field} field`);
  }, [user]);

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

  // Save all business data
  const saveAllData = useCallback(async (updatedInfo?: BusinessInformation): Promise<boolean> => {
    try {
      setState(prev => ({ ...prev, isLoading: true }));
      const dataToSave = updatedInfo || state.businessInfo;
      
      if (!dataToSave) {
        throw new Error("No data to save");
      }
      
      // Save to localStorage first
      if (user) {
        localStorage.setItem(`business_info_${user.id}`, JSON.stringify(dataToSave));
      }
      
      if (!user) {
        notification.warning("لم يتم تسجيل الدخول", {
          description: "تم حفظ البيانات محلياً فقط، قم بتسجيل الدخول لحفظها على السيرفر"
        });
        setState(prev => ({ ...prev, isLoading: false }));
        return true;
      }
      
      // Try saving to server
      const result = await saveBusinessInfo(user.id, dataToSave);
      
      setState(prev => ({ 
        ...prev, 
        isLoading: false,
        lastSavedAt: new Date()
      }));
      
      return !!result;
    } catch (error) {
      console.error("Error saving business data:", error);
      setState(prev => ({ ...prev, isLoading: false }));
      return false;
    }
  }, [state.businessInfo, user]);

  // Set loading state
  const setIsLoading = useCallback((isLoading: boolean) => {
    setState(prev => ({ ...prev, isLoading }));
  }, []);

  return (
    <BusinessDataContext.Provider
      value={{
        ...state,
        setBusinessInfo,
        updateBusinessInfo,
        saveAllData,
        setIsLoading,
        initializeDefaultBusinessInfo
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
