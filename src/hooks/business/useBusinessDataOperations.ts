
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
  // Business data fetching from Supabase
  const fetchBusinessInfo = useCallback(async () => {
    if (!userId) {
      return null;
    }

    try {
      setIsLoading(true);
      const data = await getBusinessInfo(userId);
      
      if (data) {
        setBusinessInfo(data);
        
        // Sync business params with fetched data
        if (updateBusinessParams) {
          const params = {
            monthlyUnits: data.financialPlan.monthlyUnits || 1000,
            unitDirectCost: data.productsServices.averageUnitCost || 3500,
            monthlyFixedCost: data.financialPlan.monthlyFixedCost || 60000,
            profitMarginPercent: data.productsServices.averageProfitMargin || 30,
            variableCostPercent: data.financialPlan.monthlyVariableCostPercent || 10,
            marketingCosts: {
              marketingBudget: data.marketingStrategy.marketingBudget || 120000,
              advertisingCostPercent: data.marketingStrategy.advertisingCostPercent || 10,
              advertisingTaxRate: data.marketingStrategy.advertisingTaxRate || 0.15,
              contentProductionCost: data.marketingStrategy.contentProductionCost || 15000,
              influencerCost: data.marketingStrategy.influencerMarketingCost || 30000,
              marketingTeamCost: data.marketingStrategy.marketingTeamCost || 25000,
            }
          };
          
          updateBusinessParams(params);
        }
        
        return data;
      } else {
        // Initialize with default business info
        const defaultInfo = initializeDefaultBusinessInfo();
        setBusinessInfo(defaultInfo);
        return defaultInfo;
      }
    } catch (error) {
      console.error("Error fetching business info:", error);
      notification.error({
        title: "خطأ في جلب البيانات", 
        description: "تعذر جلب بيانات النشاط التجاري من الخادم."
      });
      
      // Initialize with default business info
      const defaultInfo = initializeDefaultBusinessInfo();
      setBusinessInfo(defaultInfo);
      return defaultInfo;
    } finally {
      setIsLoading(false);
    }
  }, [userId, setIsLoading, setBusinessInfo, updateBusinessParams, initializeDefaultBusinessInfo]);

  // Sync with backend
  const syncWithBackend = useCallback(async (lastSyncedAt: Date | null = null) => {
    if (!userId || !businessInfo) return null;
    
    try {
      setIsLoading(true);
      const result = await syncBusinessInfo(userId);
      
      if (result) {
        // Update local state with synced data
        setBusinessInfo(result);
        
        // Update last synced time if provided by API
        if (setLastSyncedAt) {
          setLastSyncedAt(new Date());
        }
        
        // Reset pending changes flag
        if (setHasPendingChanges) {
          setHasPendingChanges(false);
        }
        
        return result;
      }
    } catch (error) {
      console.error("Error syncing business info:", error);
      notification.error({
        title: "خطأ في المزامنة", 
        description: "تعذر مزامنة البيانات مع الخادم. سيتم حفظ التغييرات محلياً."
      });
    } finally {
      setIsLoading(false);
    }
    
    return null;
  }, [userId, businessInfo, setIsLoading, setBusinessInfo, setLastSyncedAt, setHasPendingChanges]);

  return { fetchBusinessInfo, syncWithBackend };
};
