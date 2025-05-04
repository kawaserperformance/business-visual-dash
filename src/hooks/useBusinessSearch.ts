
import { useMemo } from 'react';
import { BusinessInformation } from "@/types/business-info";

export const useBusinessSearch = (
  businessInfo: BusinessInformation | null, 
  searchTerm: string
) => {
  const searchResults = useMemo(() => {
    if (!businessInfo || !searchTerm || searchTerm.trim() === '') {
      return null;
    }

    const term = searchTerm.toLowerCase().trim();
    const results = {
      basicInfo: [],
      productsServices: [],
      marketInfo: [],
      financialPlan: [],
      marketingStrategy: []
    };
    
    // Search in basicInfo
    const basicInfo = businessInfo.basicInfo;
    if (basicInfo.businessName?.toLowerCase().includes(term) || 
        basicInfo.description?.toLowerCase().includes(term) ||
        basicInfo.industry?.toLowerCase().includes(term)) {
      results.basicInfo.push('basicInfo');
    }
    
    // Search in products and services
    if (businessInfo.productsServices?.items) {
      const products = businessInfo.productsServices.items.filter(
        item => item.name?.toLowerCase().includes(term) || 
              item.description?.toLowerCase().includes(term)
      );
      if (products.length > 0) {
        results.productsServices.push('products');
      }
    }
    
    // Search in market info
    const marketInfo = businessInfo.marketInfo;
    if (marketInfo.targetMarket?.toLowerCase().includes(term) ||
        marketInfo.targetAudience?.toLowerCase().includes(term)) {
      results.marketInfo.push('marketInfo');
    }
    
    if (marketInfo.competitors) {
      const competitors = marketInfo.competitors.filter(
        comp => comp.name?.toLowerCase().includes(term) ||
              comp.strengths?.toLowerCase().includes(term) ||
              comp.weaknesses?.toLowerCase().includes(term)
      );
      if (competitors.length > 0) {
        results.marketInfo.push('competitors');
      }
    }
    
    // Check if any results were found
    const hasResults = Object.values(results).some(
      section => section.length > 0
    );
    
    return hasResults ? results : null;
  }, [businessInfo, searchTerm]);
  
  return searchResults;
};
