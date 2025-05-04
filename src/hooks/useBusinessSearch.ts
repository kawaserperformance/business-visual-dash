
import { useMemo } from 'react';
import { BusinessInformation } from "@/types/business-info";

interface SearchResult {
  basicInfo: string[];
  productsServices: string[];
  marketInfo: string[];
  financialPlan: string[];
  marketingStrategy: string[];
}

export const useBusinessSearch = (
  businessInfo: BusinessInformation | null, 
  searchTerm: string
): SearchResult | null => {
  const searchResults = useMemo(() => {
    if (!businessInfo || !searchTerm || searchTerm.trim() === '') {
      return null;
    }

    const term = searchTerm.toLowerCase().trim();
    const results: SearchResult = {
      basicInfo: [],
      productsServices: [],
      marketInfo: [],
      financialPlan: [],
      marketingStrategy: []
    };
    
    // Search in basicInfo
    const basicInfo = businessInfo.basicInfo;
    if (
      basicInfo.businessName?.toLowerCase().includes(term) || 
      basicInfo.description?.toLowerCase().includes(term) ||
      basicInfo.industry?.toLowerCase().includes(term) ||
      basicInfo.businessType?.toLowerCase().includes(term) ||
      basicInfo.location?.toLowerCase().includes(term) ||
      basicInfo.foundedYear?.toString().includes(term)
    ) {
      results.basicInfo.push('basicInfo');
    }
    
    // Search in products and services
    if (businessInfo.productsServices?.items) {
      const products = businessInfo.productsServices.items.filter(
        item => (item.name?.toLowerCase().includes(term) || 
                item.description?.toLowerCase().includes(term) ||
                item.category?.toLowerCase().includes(term) ||
                item.price?.toString().includes(term))
      );
      if (products.length > 0) {
        results.productsServices.push('products');
      }
    }
    
    // Search in market info
    const marketInfo = businessInfo.marketInfo;
    if (
      marketInfo.targetMarket?.toLowerCase().includes(term) ||
      marketInfo.targetAudience?.toLowerCase().includes(term) ||
      marketInfo.marketSize?.toString().includes(term) ||
      marketInfo.marketTrend?.toLowerCase().includes(term)
    ) {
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
    
    // Search in financial plan
    const financialPlan = businessInfo.financialPlan;
    if (
      financialPlan.initialInvestment?.toString().includes(term) ||
      financialPlan.monthlyFixedCosts?.toString().includes(term) ||
      financialPlan.revenueStreams?.some(stream => 
        stream.name?.toLowerCase().includes(term) ||
        stream.description?.toLowerCase().includes(term)
      )
    ) {
      results.financialPlan.push('financialPlan');
    }
    
    // Search in marketing strategy
    const marketingStrategy = businessInfo.marketingStrategy;
    if (
      marketingStrategy.marketingBudget?.toString().includes(term) ||
      marketingStrategy.advertisingCostPercentage?.toString().includes(term) ||
      marketingStrategy.channels?.some(channel => 
        channel.name?.toLowerCase().includes(term) ||
        channel.description?.toLowerCase().includes(term)
      )
    ) {
      results.marketingStrategy.push('marketingStrategy');
    }
    
    // Check if any results were found
    const hasResults = Object.values(results).some(
      section => section.length > 0
    );
    
    return hasResults ? results : null;
  }, [businessInfo, searchTerm]);
  
  return searchResults;
};
