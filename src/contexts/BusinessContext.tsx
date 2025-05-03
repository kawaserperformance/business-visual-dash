
import React, { createContext, useContext, ReactNode, useEffect } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { useBusinessCalculations } from '@/hooks/useBusinessCalculations';
import { useBusinessData } from '@/hooks/useBusinessData';
import { useLoadBusinessData } from '@/hooks/useLoadBusinessData';
import { useAuth } from '@/contexts/AuthContext';

const defaultBusinessParams: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMargin: 0.3,
  variableCostMargin: 0.1,
  marketingCosts: {
    advertisingCostPercentage: 10,
    advertisingTaxRate: 0.14,
    contentProductionCost: 15000,
    influencerCost: 30000,
    marketingTeamCost: 25000,
  },
};

type BusinessContextType = {
  businessInfo: BusinessInformation | null;
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  isLoading: boolean;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => void;
  saveAllData: () => Promise<void>;
  refreshData: () => Promise<void>;
  triggerSync: () => void;
};

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  
  // Use our custom hooks for better separation of concerns
  const {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo
  } = useBusinessCalculations(defaultBusinessParams);

  const {
    businessInfo,
    setBusinessInfo,
    isLoading,
    setIsLoading,
    initializeDefaultBusinessInfo,
    updateBusinessInfo,
    saveAllData: saveBusinessData,
    lastSavedAt
  } = useBusinessData(businessParams);

  // Load business data on initial mount
  const { refreshData, triggerSync } = useLoadBusinessData(
    isLoading,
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
    }
  };

  // Auto-save on significant changes
  useEffect(() => {
    if (businessInfo && !isLoading && !authLoading && user) {
      // If there have been changes and we haven't saved in the last 2 minutes
      const shouldAutoSave = lastSavedAt === null || 
        (new Date().getTime() - lastSavedAt.getTime() > 2 * 60 * 1000);
      
      if (shouldAutoSave) {
        saveAllData();
      }
    }
  }, [businessParams, user?.id]);

  return (
    <BusinessContext.Provider
      value={{
        businessInfo,
        businessParams,
        calculationResults,
        isLoading: isLoading || authLoading,
        updateBusinessParams,
        updateBusinessInfo,
        saveAllData,
        refreshData,
        triggerSync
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
