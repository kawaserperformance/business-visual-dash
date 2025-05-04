
import { MarketingStrategy } from "@/types/business-info";

export const calculateMarketingStrategyCompletion = (data: MarketingStrategy): number => {
  let completedFields = 0;
  let totalFields = 0;
  
  // Check main fields
  const mainFields = [
    'marketingBudget', 
    'advertisingCostPercentage', 
    'contentProductionCost', 
    'influencerMarketingCost', 
    'marketingTeamCost'
  ];
  
  for (const field of mainFields) {
    totalFields++;
    if (data[field as keyof typeof data] !== undefined && 
        data[field as keyof typeof data] !== null) {
      completedFields++;
    }
  }
  
  // Give additional weight to having channels
  totalFields++;
  if (Array.isArray(data.channels) && data.channels.length > 0) {
    completedFields++;
  }
  
  return Math.round((completedFields / totalFields) * 100);
};
