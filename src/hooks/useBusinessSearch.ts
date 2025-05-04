
import { useEffect, useState } from 'react';
import { BusinessInformation } from '@/types/business-info';

type SearchResult = {
  basicInfo: string[];
  productsServices: string[];
  marketInfo: string[];
  financialPlan: string[];
  marketingStrategy: string[];
};

export const useBusinessSearch = (
  businessInfo: BusinessInformation | null, 
  searchTerm: string
): SearchResult | null => {
  const [results, setResults] = useState<SearchResult | null>(null);
  
  useEffect(() => {
    if (!businessInfo || !searchTerm || searchTerm.trim().length < 2) {
      setResults(null);
      return;
    }
    
    // Convert search term to lowercase for case-insensitive searching
    const term = searchTerm.toLowerCase();
    const foundResults: SearchResult = {
      basicInfo: [],
      productsServices: [],
      marketInfo: [],
      financialPlan: [],
      marketingStrategy: []
    };
    
    // Search in basic info
    if (businessInfo.basicInfo) {
      if (businessInfo.basicInfo.businessName?.toLowerCase().includes(term)) foundResults.basicInfo.push('businessName');
      if (businessInfo.basicInfo.industry?.toLowerCase().includes(term)) foundResults.basicInfo.push('industry');
      if (businessInfo.basicInfo.description?.toLowerCase().includes(term)) foundResults.basicInfo.push('description');
      if (businessInfo.basicInfo.businessType?.toLowerCase().includes(term)) foundResults.basicInfo.push('businessType');
      if (String(businessInfo.basicInfo.foundedYear)?.toLowerCase().includes(term)) foundResults.basicInfo.push('foundedYear');
    }
    
    // Search in products and services
    if (businessInfo.productsServices && Array.isArray(businessInfo.productsServices.items)) {
      businessInfo.productsServices.items.forEach((item, index) => {
        if (item.name.toLowerCase().includes(term)) foundResults.productsServices.push(`item-${index}-name`);
        if (item.description.toLowerCase().includes(term)) foundResults.productsServices.push(`item-${index}-description`);
        if (item.category && item.category.toLowerCase().includes(term)) foundResults.productsServices.push(`item-${index}-category`);
        if (String(item.sellingPrice).includes(term)) foundResults.productsServices.push(`item-${index}-sellingPrice`);
      });
    }
    
    // Search in market info
    if (businessInfo.marketInfo) {
      if (businessInfo.marketInfo.targetMarket?.toLowerCase().includes(term)) foundResults.marketInfo.push('targetMarket');
      if (businessInfo.marketInfo.targetAudience?.toLowerCase().includes(term)) foundResults.marketInfo.push('targetAudience');
      if (businessInfo.marketInfo.marketTrend?.toLowerCase().includes(term)) foundResults.marketInfo.push('marketTrend');
      
      if (Array.isArray(businessInfo.marketInfo.competitors)) {
        businessInfo.marketInfo.competitors.forEach((competitor, index) => {
          if (competitor.name.toLowerCase().includes(term)) foundResults.marketInfo.push(`competitor-${index}-name`);
          if (competitor.strengths.toLowerCase().includes(term)) foundResults.marketInfo.push(`competitor-${index}-strengths`);
          if (competitor.weaknesses.toLowerCase().includes(term)) foundResults.marketInfo.push(`competitor-${index}-weaknesses`);
        });
      }
    }
    
    // Search in financial plan
    if (businessInfo.financialPlan) {
      if (String(businessInfo.financialPlan.monthlyFixedCost).includes(term)) foundResults.financialPlan.push('monthlyFixedCost');
      if (String(businessInfo.financialPlan.initialInvestment).includes(term)) foundResults.financialPlan.push('initialInvestment');
      
      const revenueStreams = businessInfo.financialPlan.revenueStreams || [];
      revenueStreams.forEach((stream, index) => {
        if (stream.name.toLowerCase().includes(term)) foundResults.financialPlan.push(`revenueStream-${index}-name`);
      });
    }
    
    // Search in marketing strategy
    if (businessInfo.marketingStrategy && Array.isArray(businessInfo.marketingStrategy.channels)) {
      businessInfo.marketingStrategy.channels.forEach((channel, index) => {
        if (channel.name.toLowerCase().includes(term)) foundResults.marketingStrategy.push(`channel-${index}-name`);
        if (channel.description.toLowerCase().includes(term)) foundResults.marketingStrategy.push(`channel-${index}-description`);
      });
    }
    
    setResults(foundResults);
  }, [businessInfo, searchTerm]);
  
  return results;
};
