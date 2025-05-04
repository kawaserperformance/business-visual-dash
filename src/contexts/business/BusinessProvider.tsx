
import React, { createContext, useContext, ReactNode, useCallback } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { BusinessDataProvider, useBusinessData } from './BusinessDataProvider';
import { BusinessCalculationsProvider, useBusinessCalculations } from './BusinessCalculationsProvider';
import { BusinessSyncProvider, useBusinessSync } from './BusinessSyncProvider';

// Define the combined context type
export interface BusinessContextType {
  // Data properties
  businessInfo: BusinessInformation | null;
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  isLoading: boolean;
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
  
  // Methods
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  saveAllData: () => Promise<void>;
  refreshData: () => Promise<void>;
  triggerSync: () => void;
  getDataRelationships: () => any;
  syncParamsWithBusinessInfo: (businessInfo: BusinessInformation) => BusinessInformation | null;
  syncBusinessInfoWithParams: (businessInfo: BusinessInformation | null) => BusinessParams;
}

// Create the context
const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

// Create a component that connects all providers and exposes a unified API
const BusinessProviderCore = ({ children }: { children: ReactNode }) => {
  // Use all our providers' hooks
  const {
    businessInfo,
    isLoading,
    updateBusinessInfo: originalUpdateBusinessInfo,
    saveAllData: originalSaveAllData,
    setIsLoading,
    setBusinessInfo,
    initializeDefaultBusinessInfo
  } = useBusinessData();
  
  const {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo,
    syncBusinessInfoWithParams
  } = useBusinessCalculations();
  
  const {
    isOnline,
    hasPendingChanges,
    lastSyncedAt,
    refreshData,
    triggerSync,
    getDataRelationships,
    setHasPendingChanges
  } = useBusinessSync();

  // Enhanced updateBusinessInfo that syncs with params and sets pending changes
  const updateBusinessInfo = useCallback(async (field: keyof BusinessInformation, data: any) => {
    // Call the original function to update business info
    await originalUpdateBusinessInfo(field, data);
    
    // Set pending changes flag
    setHasPendingChanges(true);
    
    // Log this update if needed - use String() for symbol conversion
    console.log(`Business info updated: ${String(field)}`);
  }, [originalUpdateBusinessInfo, setHasPendingChanges]);

  // Enhanced saveAllData that syncs params before saving
  const saveAllData = useCallback(async () => {
    try {
      setIsLoading(true);
      
      // Sync business info with current params before saving
      const updatedInfo = syncParamsWithBusinessInfo(businessInfo as BusinessInformation);
      
      if (!updatedInfo) {
        throw new Error("فشل في تحضير البيانات للحفظ");
      }
      
      await originalSaveAllData(updatedInfo);
      
      if (!isOnline) {
        setHasPendingChanges(true);
      } else {
        setHasPendingChanges(false);
      }
    } finally {
      setIsLoading(false);
    }
  }, [businessInfo, isOnline, originalSaveAllData, setHasPendingChanges, setIsLoading, syncParamsWithBusinessInfo]);

  return (
    <BusinessContext.Provider
      value={{
        businessInfo,
        businessParams,
        calculationResults,
        isLoading,
        isOnline,
        hasPendingChanges,
        lastSyncedAt,
        updateBusinessParams,
        updateBusinessInfo,
        saveAllData,
        refreshData,
        triggerSync,
        getDataRelationships,
        syncParamsWithBusinessInfo,
        syncBusinessInfoWithParams
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

// The main provider component that wraps all our providers
export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  return (
    <BusinessDataProvider>
      <BusinessCalculationsProvider>
        {(dataProps) => (
          <BusinessSyncProvider
            businessInfo={dataProps.businessInfo}
            setBusinessInfo={dataProps.setBusinessInfo}
            isLoading={dataProps.isLoading}
            setIsLoading={dataProps.setIsLoading}
            initializeDefaultBusinessInfo={dataProps.initializeDefaultBusinessInfo}
          >
            <BusinessProviderCore>
              {children}
            </BusinessProviderCore>
          </BusinessSyncProvider>
        )}
      </BusinessCalculationsProvider>
    </BusinessDataProvider>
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
