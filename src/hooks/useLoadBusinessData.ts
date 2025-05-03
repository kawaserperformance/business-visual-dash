
import { useEffect } from 'react';
import { getBusinessInfo } from "@/services/businessInfoSupabase";
import { toast } from "sonner";
import { BusinessParams } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";

interface BusinessInfoResponse {
  success: boolean;
  data?: BusinessInformation | null;
  error?: string;
}

export const useLoadBusinessData = (
  isLoading: boolean,
  setIsLoading: (loading: boolean) => void,
  businessInfo: BusinessInformation | null,
  updateBusinessParams: (params: Partial<BusinessParams>) => void,
  initializeDefaultBusinessInfo: () => void,
  setBusinessInfo: (info: BusinessInformation) => void
) => {
  
  const refreshData = async () => {
    try {
      setIsLoading(true);
      
      // Get business info from database, passing an empty userId for now
      const result = await getBusinessInfo("");
      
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
        
        toast("تم تحميل البيانات", {
          description: "تم تحميل بيانات النشاط التجاري بنجاح"
        });
      } else if (!businessInfo) {
        // Initialize with default data if no data found and we don't have any data yet
        initializeDefaultBusinessInfo();
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      toast("خطأ في تحميل البيانات", {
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

  // Load data on initial mount
  useEffect(() => {
    refreshData();
  }, []);

  return { refreshData };
};
