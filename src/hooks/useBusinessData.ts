
import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { BusinessParams } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";
import { useAuth } from "@/contexts/AuthContext";

interface BusinessInfoResponse {
  success: boolean;
  data?: BusinessInformation | null;
  error?: string;
}

export const useBusinessData = (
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
  
  // Function to update data from server or local sources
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
      
      // Try to fetch data from server
      // (For now we'll assume it returns null as implementation is not shown)
      const serverData = null;
      
      // Use local data if no server data found
      const finalData = serverData || businessInfo;
      
      // Create appropriate response object
      const response: BusinessInfoResponse = {
        success: !!finalData,
        data: finalData
      };
      
      if (response.success && response.data) {
        setBusinessInfo(response.data);
        
        // Sync business params with loaded data
        const financialPlan = response.data.financialPlan;
        const marketingStrategy = response.data.marketingStrategy;
        const productsServices = response.data.productsServices;
        
        updateBusinessParams({
          monthlyUnits: financialPlan.monthlyUnits || 1000,
          unitDirectCost: productsServices.averageUnitCost || 3500,
          monthlyFixedCost: financialPlan.monthlyFixedCost || 60000,
          profitMarginPercent: productsServices.averageProfitMargin || 30,
          variableCostPercent: financialPlan.monthlyVariableCostPercent || 10,
          marketingCosts: {
            marketingBudget: marketingStrategy?.marketingBudget || 120000,
            advertisingCostPercent: marketingStrategy?.advertisingCostPercent || 10,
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
        // Initialize default data if no data found and we don't have current data
        initializeDefaultBusinessInfo();
        toast.info("تم تهيئة البيانات الافتراضية", {
          description: "لم نتمكن من العثور على بيانات محفوظة"
        });
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      toast.error("خطأ في تحميل البيانات", {
          description: "لم نتمكن من تحميل البيانات المحفوظة."
      });
      
      // Initialize default data in case of error
      if (!businessInfo) {
        initializeDefaultBusinessInfo();
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { refreshData, lastSyncedAt };
};
