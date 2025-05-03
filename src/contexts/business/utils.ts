
import { BusinessInformation } from "@/types/business-info";

// Helper function to get relationships between different data sections
export const getDataRelationships = () => {
  return {
    'basicInfo': ['marketInfo'],
    'productsServices': ['financialPlan', 'marketingStrategy'],
    'marketInfo': ['basicInfo', 'productsServices', 'marketingStrategy'],
    'financialPlan': ['productsServices', 'marketingStrategy'],
    'marketingStrategy': ['productsServices', 'financialPlan']
  };
};

// Logs business info update activities
export const logBusinessInfoUpdate = async (field: keyof BusinessInformation) => {
  try {
    console.log(`Updated business info section: ${field}`);
    
    // In the future, this could be expanded to log to an activity database
    return true;
  } catch (error) {
    console.error("Error logging business info update:", error);
    return false;
  }
};

// Logs business data save activities
export const logBusinessDataSave = async (isOnline: boolean) => {
  try {
    const saveLocation = isOnline ? "remote database" : "local storage";
    console.log(`Business data saved to ${saveLocation}`);
    
    // This function could be expanded later to log save activities
    return true;
  } catch (error) {
    console.error("Error logging business data save:", error);
    return false;
  }
};

// Function to sync marketing funnel distribution
export const syncMarketingFunnelDistribution = (
  businessInfo: BusinessInformation,
  funnelDistribution: {
    tofu: number;
    mofu: number;
    bofu: number;
  }
) => {
  // Ensure businessInfo has the marketingStrategy
  if (!businessInfo.marketingStrategy) return businessInfo;
  
  // Update the marketingStrategy with the funnel distribution
  return {
    ...businessInfo,
    marketingStrategy: {
      ...businessInfo.marketingStrategy,
      funnelDistribution: funnelDistribution
    }
  };
};
