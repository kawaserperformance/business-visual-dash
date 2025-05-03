
import { useCallback } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { getBusinessInfo } from '@/services/businessInfoSupabase';

interface UseBusinessDataProps {
  userId: string | undefined;
  setBusinessInfo: (info: BusinessInformation) => void;
  businessInfo: BusinessInformation | null;
  setIsLoading: (loading: boolean) => void;
  isLoading: boolean;
  initializeDefaultBusinessInfo: () => void;
  updateBusinessParams: (params: any) => void;
  setLastSyncedAt: (time: Date) => void;
  setHasPendingChanges: (pending: boolean) => void;
}

export const useBusinessDataOperations = ({
  userId,
  setBusinessInfo,
  businessInfo,
  setIsLoading,
  isLoading,
  initializeDefaultBusinessInfo,
  updateBusinessParams,
  setLastSyncedAt,
  setHasPendingChanges
}: UseBusinessDataProps) => {
  // Get local business info
  const getLocalBusinessInfo = useCallback((userId: string) => {
    try {
      const localData = localStorage.getItem(`business_info_${userId}`);
      if (localData) {
        return JSON.parse(localData);
      }
    } catch (error) {
      console.error("Error reading local business info:", error);
    }
    return null;
  }, []);

  // Refresh data from server or local storage
  const refreshData = useCallback(async () => {
    try {
      setIsLoading(true);
      
      if (!userId) {
        console.log("No authenticated user, using default data");
        if (!businessInfo) {
          initializeDefaultBusinessInfo();
        }
        setIsLoading(false);
        return;
      }
      
      // Try getting data from server
      const serverData = await getBusinessInfo(userId);
      
      // Use local data if no server data
      const finalData = serverData || getLocalBusinessInfo(userId);
      
      if (finalData) {
        setBusinessInfo(finalData);
        
        // Sync business params
        const financialPlan = finalData.financialPlan;
        const marketingStrategy = finalData.marketingStrategy;
        const productsServices = finalData.productsServices;
        
        updateBusinessParams({
          monthlyUnits: financialPlan.expectedMonthlyUnits || 1000,
          unitDirectCost: productsServices.averageUnitCost || 3500,
          monthlyFixedCost: financialPlan.monthlyFixedCost || 60000,
          profitMargin: (productsServices.averageProfitMargin / 100) || 0.3,
          variableCostMargin: (financialPlan.monthlyVariableCostMargin / 100) || 0.1,
          marketingCosts: {
            advertisingCostPercentage: marketingStrategy?.advertisingCostPercentage || 10,
            advertisingTaxRate: 0.14,
            contentProductionCost: marketingStrategy?.contentProductionCost || 15000,
            influencerCost: marketingStrategy?.influencerMarketingCost || 30000,
            marketingTeamCost: marketingStrategy?.marketingTeamCost || 25000,
          }
        });
        
        setLastSyncedAt(new Date());
        setHasPendingChanges(false);
      } else if (!businessInfo) {
        // Initialize default data if no data found
        initializeDefaultBusinessInfo();
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      
      // Initialize default data on error
      if (!businessInfo) {
        initializeDefaultBusinessInfo();
      }
    } finally {
      setIsLoading(false);
    }
  }, [
    userId, 
    businessInfo, 
    setIsLoading, 
    initializeDefaultBusinessInfo, 
    getLocalBusinessInfo, 
    setBusinessInfo, 
    updateBusinessParams, 
    setLastSyncedAt, 
    setHasPendingChanges
  ]);

  return {
    refreshData,
    getLocalBusinessInfo
  };
};
