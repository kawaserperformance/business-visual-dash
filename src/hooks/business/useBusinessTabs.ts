
import { useState, useMemo } from "react";
import { BusinessInformation } from "@/types/business-info";

export const useBusinessTabs = (businessInfo: BusinessInformation | null) => {
  const [activeTab, setActiveTab] = useState("summary");
  
  // Calculate completion percentage for each section
  const completionStatus = useMemo(() => {
    if (!businessInfo) {
      return {
        "summary": 0,
        "basic-info": 0,
        "products-services": 0,
        "market-info": 0,
        "financial-plan": 0,
        "marketing-strategy": 0
      };
    }
    
    return {
      "summary": 100, // Summary is always complete
      "basic-info": calculateCompletionPercentage(businessInfo.basicInfo, [
        'businessName', 'description', 'legalStructure', 'foundingDate'
      ]),
      "products-services": calculateCompletionPercentage(businessInfo.productsServices, [
        'items', 'averageSellingPrice', 'averageProfitMargin'
      ]),
      "market-info": calculateCompletionPercentage(businessInfo.marketInfo, [
        'targetMarket', 'competitors', 'marketSize', 'marketShare'
      ]),
      "financial-plan": calculateCompletionPercentage(businessInfo.financialPlan, [
        'initialInvestment', 'monthlyOperatingCosts', 'breakEvenAnalysis'
      ]),
      "marketing-strategy": calculateCompletionPercentage(businessInfo.marketingStrategy, [
        'channels', 'marketingBudget', 'advertisingCostPercentage'
      ])
    };
  }, [businessInfo]);
  
  // Overall completion percentage of the business info
  const calculateOverallCompletionPercentage = useMemo(() => {
    if (!businessInfo) return 0;
    
    const keyFields = {
      basicInfo: ['businessName', 'description', 'legalStructure', 'foundingDate'],
      productsServices: ['items', 'averageSellingPrice', 'averageProfitMargin'],
      marketInfo: ['targetMarket', 'marketSize', 'marketShare'],
      financialPlan: ['initialInvestment', 'monthlyOperatingCosts'],
      marketingStrategy: ['marketingBudget', 'advertisingCostPercentage', 'channels']
    };
    
    let totalFields = 0;
    let completedFields = 0;
    
    Object.entries(keyFields).forEach(([section, fields]) => {
      const sectionData = businessInfo[section as keyof BusinessInformation];
      if (!sectionData) return;
      
      fields.forEach(field => {
        totalFields++;
        const value = sectionData[field as keyof typeof sectionData];
        
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            if ((value as any[]).length > 0) completedFields++;
          } 
          else if (typeof value === 'string') {
            if ((value as string).trim() !== '') completedFields++;
          } 
          else if (typeof value === 'number') {
            if (value > 0) completedFields++;
          }
          else if (typeof value === 'object') {
            // Need to add type assertion to prevent 'never' type error
            if (Object.keys(value as object).length > 0) completedFields++;
          }
          else if (typeof value === 'boolean') {
            completedFields++;
          }
        }
      });
    });
    
    return totalFields > 0 ? Math.round((completedFields / totalFields) * 100) : 0;
  }, [businessInfo]);
  
  return {
    activeTab,
    setActiveTab,
    completionStatus,
    completionPercentage: calculateOverallCompletionPercentage
  };
};

// Helper function to calculate completion percentage
function calculateCompletionPercentage(sectionData: any, fields: string[]): number {
  if (!sectionData) return 0;
  
  let completedFields = 0;
  
  fields.forEach(field => {
    const value = sectionData[field];
    if (value !== undefined && value !== null) {
      // For arrays, check if there are items
      if (Array.isArray(value)) {
        if ((value as any[]).length > 0) completedFields++;
      }
      // For numbers, check if not zero
      else if (typeof value === 'number') {
        if (value !== 0) completedFields++;
      }
      // For strings, check if not empty
      else if (typeof value === 'string') {
        if ((value as string).trim() !== '') completedFields++;
      }
      // For objects, check if it exists and has properties
      else if (typeof value === 'object') {
        // Add type assertion to prevent 'never' type error
        if (value !== null && Object.keys(value as object).length > 0) completedFields++;
      }
      // For other values, consider complete
      else {
        completedFields++;
      }
    }
  });
  
  return Math.round((completedFields / fields.length) * 100);
}
