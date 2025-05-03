
import React, { createContext, useContext, ReactNode } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { useBusinessCalculations } from '@/hooks/useBusinessCalculations';
import { useBusinessData } from '@/hooks/useBusinessData';
import { useLoadBusinessData } from '@/hooks/useLoadBusinessData';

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
};

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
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
    saveAllData: saveBusinessData
  } = useBusinessData(businessParams);

  // Load business data on initial mount
  const { refreshData } = useLoadBusinessData(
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

  return (
    <BusinessContext.Provider
      value={{
        businessInfo,
        businessParams,
        calculationResults,
        isLoading,
        updateBusinessParams,
        updateBusinessInfo,
        saveAllData,
        refreshData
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
