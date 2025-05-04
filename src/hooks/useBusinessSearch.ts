
import { useState, useEffect, useMemo } from 'react';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { BusinessInformation } from '@/types/business-info';

// Type for search results by section
type SearchResults = {
  [key: string]: string[];
};

/**
 * Custom hook for searching through business information
 * @param searchTerm - The term to search for
 * @returns Search results organized by business section
 */
export const useBusinessSearch = (searchTerm: string): SearchResults => {
  const { businessInfo } = useBusinessContext();
  const [results, setResults] = useState<SearchResults>({});

  // Perform the search whenever the searchTerm or businessInfo changes
  useEffect(() => {
    if (!searchTerm || !businessInfo) {
      setResults({});
      return;
    }

    const newResults: SearchResults = {};
    const term = searchTerm.toLowerCase().trim();

    // Search in basicInfo
    if (businessInfo.basicInfo) {
      const matchingBasicInfoFields = Object.keys(businessInfo.basicInfo).filter(key => {
        const value = businessInfo.basicInfo[key as keyof typeof businessInfo.basicInfo];
        return value && String(value).toLowerCase().includes(term);
      });
      
      if (matchingBasicInfoFields.length > 0) {
        newResults.basicInfo = matchingBasicInfoFields;
      }
    }

    // Search in productsServices
    if (businessInfo.productsServices) {
      const productsMatches = businessInfo.productsServices.products?.filter(
        product => product.name.toLowerCase().includes(term) || 
                 product.description.toLowerCase().includes(term)
      ).map(product => product.name);
      
      const servicesMatches = businessInfo.productsServices.services?.filter(
        service => service.name.toLowerCase().includes(term) || 
                 service.description.toLowerCase().includes(term)
      ).map(service => service.name);
      
      const itemsMatches = businessInfo.productsServices.items?.filter(
        item => item.name.toLowerCase().includes(term) || 
              item.description.toLowerCase().includes(term)
      ).map(item => item.name);
      
      const allMatches = [...(productsMatches || []), ...(servicesMatches || []), ...(itemsMatches || [])];
      
      if (allMatches.length > 0) {
        newResults.productsServices = allMatches;
      }
    }

    // Search in marketInfo
    if (businessInfo.marketInfo) {
      const marketInfoMatches = Object.keys(businessInfo.marketInfo).filter(key => {
        if (key === 'competitors') return false; // Handle competitors separately
        const value = businessInfo.marketInfo[key as keyof typeof businessInfo.marketInfo];
        return value && String(value).toLowerCase().includes(term);
      });
      
      const competitorsMatches = businessInfo.marketInfo.competitors?.filter(
        competitor => competitor.name.toLowerCase().includes(term) || 
                     competitor.strengths.toLowerCase().includes(term) ||
                     competitor.weaknesses.toLowerCase().includes(term)
      ).map(competitor => competitor.name);
      
      if (marketInfoMatches.length > 0) {
        newResults.marketInfo = marketInfoMatches;
      }
      
      if (competitorsMatches && competitorsMatches.length > 0) {
        newResults.competitors = competitorsMatches;
      }
    }

    // Search in financialPlan
    if (businessInfo.financialPlan) {
      const financialPlanMatches = Object.keys(businessInfo.financialPlan).filter(key => {
        if (['variableCosts', 'revenueStreams', 'startupCosts', 'financialGoals'].includes(key)) return false;
        const value = businessInfo.financialPlan[key as keyof typeof businessInfo.financialPlan];
        return value && String(value).toLowerCase().includes(term);
      });
      
      if (financialPlanMatches.length > 0) {
        newResults.financialPlan = financialPlanMatches;
      }
    }

    // Search in marketingStrategy
    if (businessInfo.marketingStrategy) {
      const marketingStrategyMatches = Object.keys(businessInfo.marketingStrategy).filter(key => {
        if (key === 'channels') return false; // Handle channels separately
        const value = businessInfo.marketingStrategy[key as keyof typeof businessInfo.marketingStrategy];
        return value && String(value).toLowerCase().includes(term);
      });
      
      const channelsMatches = businessInfo.marketingStrategy.channels?.filter(
        channel => channel.name.toLowerCase().includes(term) || 
                 channel.description.toLowerCase().includes(term)
      ).map(channel => channel.name);
      
      if (marketingStrategyMatches.length > 0) {
        newResults.marketingStrategy = marketingStrategyMatches;
      }
      
      if (channelsMatches && channelsMatches.length > 0) {
        newResults.marketingChannels = channelsMatches;
      }
    }
    
    setResults(newResults);
  }, [searchTerm, businessInfo]);

  return results;
};
