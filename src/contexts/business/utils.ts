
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
      // Use String() to convert any symbols to strings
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
      monthlyUnits: businessInfo.financialPlan.monthlyUnits || 1000,
      unitDirectCost: businessInfo.productsServices.averageUnitCost || 3500,
      monthlyFixedCost: businessInfo.financialPlan.monthlyFixedCost || 60000,
      profitMarginPercent: businessInfo.productsServices.averageProfitMargin || 30,
      variableCostPercent: businessInfo.financialPlan.monthlyVariableCostPercent || 10,
      marketingCosts: {
        marketingBudget: businessInfo.marketingStrategy.marketingBudget || 120000,
        advertisingCostPercent: businessInfo.marketingStrategy.advertisingCostPercent || 10,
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
