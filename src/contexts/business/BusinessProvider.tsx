
import React, { createContext, useContext, ReactNode, useState } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { useBusinessCalculations } from '@/hooks/useBusinessCalculations';
import { useBusinessData } from '@/hooks/useBusinessData';
import { useLoadBusinessData } from '@/hooks/useLoadBusinessData';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { BusinessContextType, defaultBusinessParams } from './types';
import { getDataRelationships, logBusinessDataSave, logBusinessInfoUpdate } from './utils';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useBusinessAutoSave } from '@/hooks/useBusinessAutoSave';

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const { isOnline, setIsOnline } = useOnlineStatus();
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  
  // Use our custom hooks for better separation of concerns
  const {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo: originalSyncParams
  } = useBusinessCalculations(defaultBusinessParams);

  const {
    businessInfo,
    setBusinessInfo,
    isLoading,
    setIsLoading,
    initializeDefaultBusinessInfo,
    updateBusinessInfo: originalUpdateBusinessInfo,
    saveAllData: saveBusinessData,
    lastSavedAt
  } = useBusinessData(businessParams);

  // Enhanced updateBusinessInfo that logs activities
  const updateBusinessInfo = async (field: keyof BusinessInformation, data: any) => {
    // Call the original function
    originalUpdateBusinessInfo(field, data);
    
    // Log activity based on the field being updated
    await logBusinessInfoUpdate(field);
  };

  // Sync business info with params
  const syncParamsWithBusinessInfo = (updatedInfo: BusinessInformation) => {
    // Create a copy and sync with the latest business params
    const synced = originalSyncParams(updatedInfo);
    
    // Update the business info with the synced data
    if (synced) {
      setBusinessInfo(synced);
    }
    
    return synced;
  };

  // Load business data on initial mount
  const { refreshData, triggerSync, lastSyncedAt } = useLoadBusinessData(
    isLoading,
    setIsOnline,
    hasPendingChanges,
    setHasPendingChanges,
    setIsLoading,
    businessInfo,
    updateBusinessParams,
    initializeDefaultBusinessInfo,
    setBusinessInfo
  );

  // Save all business data to the database, syncing with latest params first
  const saveAllData = async () => {
    // Sync business info with current params before saving
    const updatedInfo = syncParamsWithBusinessInfo(businessInfo);
    if (updatedInfo) {
      await saveBusinessData(updatedInfo);
      
      // Log activity after successful save
      await logBusinessDataSave(isOnline);
      
      if (!isOnline) {
        setHasPendingChanges(true);
        toast.info("تم حفظ التغييرات محلياً، سيتم مزامنتها عند توفر الاتصال");
      } else {
        setHasPendingChanges(false);
      }
    }
  };

  // Setup auto-save functionality
  useBusinessAutoSave({
    businessInfo,
    isLoading,
    authLoading,
    lastSavedAt,
    user,
    businessParams,
    saveAllData
  });

  return (
    <BusinessContext.Provider
      value={{
        businessInfo,
        businessParams,
        calculationResults,
        isLoading: isLoading || authLoading,
        isOnline,
        hasPendingChanges,
        lastSyncedAt,
        updateBusinessParams,
        updateBusinessInfo,
        saveAllData,
        refreshData,
        triggerSync,
        getDataRelationships,
        syncParamsWithBusinessInfo
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

// Custom hook to use the business context
export const useBusinessContext = (): BusinessContextType => {
  const context = useContext(BusinessContext);
  
  if (context === undefined) {
    throw new Error("useBusinessContext must be used within a BusinessProvider");
  }
  
  return context;
};
