
import { useEffect, useState } from 'react';
import { getBusinessInfo, syncBusinessInfo, setupPeriodicSync, setupOnlineListener } from "@/services/businessInfoSupabase";
import { toast } from "sonner";
import { BusinessParams } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";
import { useAuth } from "@/contexts/AuthContext";

interface BusinessInfoResponse {
  success: boolean;
  data?: BusinessInformation | null;
  error?: string;
}

export const useLoadBusinessData = (
  isLoading: boolean,
  setIsOnline: (online: boolean) => void,
  hasPendingChanges: boolean,
  setHasPendingChanges: (pending: boolean) => void,
  setIsLoading: (loading: boolean) => void,
  businessInfo: BusinessInformation | null,
  updateBusinessParams: (params: Partial<BusinessParams>) => void,
  initializeDefaultBusinessInfo: () => void,
  setBusinessInfo: (info: BusinessInformation) => void
) => {
  const { user } = useAuth();
  const [syncTimeoutId, setSyncTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  
  // Function to refresh data from backend
  const refreshData = async () => {
    try {
      setIsLoading(true);
      
      if (!user) {
        console.log("No authenticated user, using default data");
        if (!businessInfo) {
          initializeDefaultBusinessInfo();
        }
        setIsLoading(false);
        return;
      }
      
      // Get business info from database using the authenticated user's ID
      const result = await getBusinessInfo(user.id);
      
      // Create a proper response object
      const response: BusinessInfoResponse = {
        success: !!result,
        data: result || null
      };
      
      if (response.success && response.data) {
        setBusinessInfo(response.data);
        
        // Sync business params with loaded data
        const financialPlan = response.data.financialPlan;
        const marketingStrategy = response.data.marketingStrategy;
        const productsServices = response.data.productsServices;
        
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
        
        toast.success("تم تحميل البيانات", {
          description: "تم تحميل بيانات النشاط التجاري بنجاح"
        });
      } else if (!businessInfo) {
        // Initialize with default data if no data found and we don't have any data yet
        initializeDefaultBusinessInfo();
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      toast.error("خطأ في تحميل البيانات", {
          description: "لم نتمكن من تحميل البيانات المحفوظة."
      });
      
      // Initialize with default data if an error occurs
      if (!businessInfo) {
        initializeDefaultBusinessInfo();
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Set up data synchronization when user changes
  useEffect(() => {
    if (user) {
      // Set up periodic sync
      const stopPeriodicSync = setupPeriodicSync(user.id, (newSyncTime) => {
        setLastSyncedAt(newSyncTime);
        setHasPendingChanges(false);
      });
      
      // Set up online/offline listener
      const stopOnlineListener = setupOnlineListener(user.id, (online) => {
        setIsOnline(online);
        if (online && hasPendingChanges) {
          triggerSync();
        }
      });
      
      // Initial data load
      refreshData();
      
      return () => {
        stopPeriodicSync();
        stopOnlineListener();
        
        // Clear any pending sync timeout
        if (syncTimeoutId) {
          clearTimeout(syncTimeoutId);
        }
      };
    } else {
      // Load data on initial mount even if no user
      refreshData();
    }
  }, [user?.id]);

  // Function to trigger a manual sync with debounce
  const triggerSync = () => {
    if (syncTimeoutId) {
      clearTimeout(syncTimeoutId);
    }
    
    if (user) {
      const timeoutId = setTimeout(async () => {
        const syncedData = await syncBusinessInfo(user.id);
        if (syncedData) {
          setBusinessInfo(syncedData);
          setLastSyncedAt(new Date());
          setHasPendingChanges(false);
        }
      }, 500); // Debounce for 500ms
      
      setSyncTimeoutId(timeoutId);
    }
  };

  return { refreshData, triggerSync, lastSyncedAt };
};
