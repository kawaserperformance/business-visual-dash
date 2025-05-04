
import { useState, useEffect, useCallback } from 'react';
import { BusinessInformation } from '@/types/business-info';

export const useBusinessSearch = (businessInfo: BusinessInformation | null) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  // Search function
  const performSearch = useCallback(
    (term: string) => {
      if (!businessInfo || !term.trim()) {
        setSearchResults([]);
        return;
      }

      setIsSearching(true);
      const results: any[] = [];

      try {
        // Search in basic info
        const basicInfo = businessInfo.basicInfo;
        if (
          basicInfo.businessName.toLowerCase().includes(term.toLowerCase()) ||
          basicInfo.description.toLowerCase().includes(term.toLowerCase()) ||
          basicInfo.industry.toLowerCase().includes(term.toLowerCase())
        ) {
          results.push({
            type: 'basicInfo',
            title: basicInfo.businessName,
            description: basicInfo.description.slice(0, 50) + '...',
            path: '/business-info/basic'
          });
        }

        // Search in products & services
        const productsServices = businessInfo.productsServices;
        const allItems = productsServices.items || 
                      [...(productsServices.products || []), ...(productsServices.services || [])];
                      
        const matchingProducts = allItems.filter(
          item =>
            item.name.toLowerCase().includes(term.toLowerCase()) ||
            item.description.toLowerCase().includes(term.toLowerCase())
        );

        matchingProducts.forEach(product => {
          results.push({
            type: 'product',
            title: product.name,
            description: product.description.slice(0, 50) + '...',
            path: '/business-info/products'
          });
        });

        // Search in market info
        const marketInfo = businessInfo.marketInfo;
        if (
          marketInfo.targetMarket.toLowerCase().includes(term.toLowerCase()) ||
          marketInfo.marketTrend.toLowerCase().includes(term.toLowerCase())
        ) {
          results.push({
            type: 'marketInfo',
            title: 'معلومات السوق',
            description: marketInfo.targetMarket.slice(0, 50) + '...',
            path: '/business-info/market'
          });
        }

        // Search in business rules
        const businessRules = businessInfo.businessRules;
        const matchingRules = businessRules.filter(
          rule =>
            rule.title.toLowerCase().includes(term.toLowerCase()) ||
            rule.description.toLowerCase().includes(term.toLowerCase())
        );

        matchingRules.forEach(rule => {
          results.push({
            type: 'rule',
            title: rule.title,
            description: rule.description.slice(0, 50) + '...',
            path: '/business-rules'
          });
        });
      } catch (error) {
        console.error('Error during search:', error);
      } finally {
        setIsSearching(false);
      }

      setSearchResults(results);
    },
    [businessInfo]
  );

  // Update search results when search term changes
  useEffect(() => {
    const delayTimer = setTimeout(() => {
      performSearch(searchTerm);
    }, 300); // Debounce search

    return () => clearTimeout(delayTimer);
  }, [searchTerm, performSearch]);

  return {
    searchTerm,
    setSearchTerm,
    searchResults,
    isSearching
  };
};
