
import { useCallback } from 'react';
import { notification } from '@/utils/notification';
import { BusinessInformation } from "@/types/business-info";
import { getBusinessInfo, syncBusinessInfo } from "@/services/businessInfoSupabase";
import { BusinessParams } from "@/utils/calculationUtils";

interface UseBusinessDataOperationsProps {
  userId?: string;
  setBusinessInfo: (info: BusinessInformation) => void;
  businessInfo: BusinessInformation | null;
  setIsLoading: (loading: boolean) => void;
  isLoading: boolean;
  initializeDefaultBusinessInfo: () => BusinessInformation;
  updateBusinessParams?: (params: Partial<BusinessParams>) => void;
  setLastSyncedAt?: (time: Date) => void;
  setHasPendingChanges?: (pending: boolean) => void;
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
}: UseBusinessDataOperationsProps) => {
  
  // Get local business info from localStorage
  const getLocalBusinessInfo = useCallback((userId: string): BusinessInformation | null => {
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
          const defaultInfo = initializeDefaultBusinessInfo();
          
          // Sync business params if provided
          if (updateBusinessParams) {
            const financialPlan = defaultInfo.financialPlan;
            const marketingStrategy = defaultInfo.marketingStrategy;
            const productsServices = defaultInfo.productsServices;
            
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
          }
        }
        
        setIsLoading(false);
        return;
      }
      
      // Try to get data from server first
      const serverData = await getBusinessInfo(userId);
      
      // If server data not available, try to get from local storage
      const finalData = serverData || getLocalBusinessInfo(userId);
      
      if (finalData) {
        setBusinessInfo(finalData);
        
        // Sync business params if provided
        if (updateBusinessParams) {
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
        }
        
        if (setLastSyncedAt) {
          setLastSyncedAt(new Date());
        }
        
        if (setHasPendingChanges) {
          setHasPendingChanges(false);
        }
        
        notification.success("تم تحميل البيانات", {
          description: "تم تحميل بيانات النشاط التجاري بنجاح"
        });
      } else if (!businessInfo) {
        // Initialize default data if no data found
        const defaultInfo = initializeDefaultBusinessInfo();
        
        if (updateBusinessParams) {
          const financialPlan = defaultInfo.financialPlan;
          const marketingStrategy = defaultInfo.marketingStrategy;
          const productsServices = defaultInfo.productsServices;
          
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
        }
        
        notification.info("تم تهيئة البيانات الافتراضية", {
          description: "لم نتمكن من العثور على بيانات محفوظة"
        });
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      notification.error("خطأ في تحميل البيانات", {
        description: "لم نتمكن من تحميل البيانات المحفوظة."
      });
      
      // Initialize default info if error occurs and no existing data
      if (!businessInfo) {
        initializeDefaultBusinessInfo();
      }
    } finally {
      setIsLoading(false);
    }
  }, [
    userId, 
    setBusinessInfo, 
    businessInfo, 
    setIsLoading, 
    initializeDefaultBusinessInfo, 
    updateBusinessParams,
    setLastSyncedAt,
    setHasPendingChanges,
    getLocalBusinessInfo
  ]);

  return { refreshData };
};
