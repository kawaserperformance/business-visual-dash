
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams } from "@/utils/calculationUtils";

// Sync business parameters with business info
export const syncParamsWithBusinessInfo = (businessInfo: BusinessInformation) => {
  if (!businessInfo) return null;
  
  try {
    // Create a deep copy of the business info object
    const updatedBusinessInfo = JSON.parse(JSON.stringify(businessInfo));
    
    // Update financial plan data
    if (updatedBusinessInfo.financialPlan) {
      // Fixed: Use String() to convert the symbol to string
      console.log(`Syncing params with business info: ${String(updatedBusinessInfo.financialPlan)}`);
    }
    
    return updatedBusinessInfo;
  } catch (error) {
    console.error("Error syncing params with business info:", error);
    return null;
  }
};

// Sync business info with business parameters
export const syncBusinessInfoWithParams = (businessInfo: BusinessInformation | null): Partial<BusinessParams> => {
  if (!businessInfo) {
    return {};
  }
  
  try {
    return {
      // Extract parameters from business info
      monthlyUnits: businessInfo.financialPlan.expectedMonthlyUnits || 1000,
      unitDirectCost: businessInfo.productsServices.averageUnitCost || 3500,
      monthlyFixedCost: businessInfo.financialPlan.monthlyFixedCost || 60000,
      profitMargin: (businessInfo.productsServices.averageProfitMargin || 30) / 100,
      variableCostMargin: (businessInfo.financialPlan.monthlyVariableCostMargin || 10) / 100,
      marketingCosts: {
        advertisingCostPercentage: businessInfo.marketingStrategy.advertisingCostPercentage || 10,
        advertisingTaxRate: businessInfo.marketingStrategy.advertisingTaxRate || 0.15,
        contentProductionCost: businessInfo.marketingStrategy.contentProductionCost || 15000,
        influencerCost: businessInfo.marketingStrategy.influencerMarketingCost || 30000,
        marketingTeamCost: businessInfo.marketingStrategy.marketingTeamCost || 25000,
      }
    };
  } catch (error) {
    console.error("Error syncing business info with params:", error);
    return {};
  }
};
