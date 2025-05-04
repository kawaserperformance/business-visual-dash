
import React from 'react';

interface SearchResultsProps {
  searchTerm: string;
  searchResults: Record<string, string[]> | null;
}

export const SearchResults = ({ searchTerm, searchResults }: SearchResultsProps) => {
  // Helper functions for search results display
  const getArabicSectionName = (section: string): string => {
    const sectionNames: Record<string, string> = {
      basicInfo: "المعلومات الأساسية",
      productsServices: "المنتجات والخدمات",
      marketInfo: "بيانات السوق",
      financialPlan: "التخطيط المالي",
      marketingStrategy: "استراتيجية التسويق"
    };
    return sectionNames[section] || section;
  };

  const getArabicItemName = (item: string): string => {
    const itemNames: Record<string, string> = {
      basicInfo: "معلومات أساسية",
      products: "منتجات",
      competitors: "منافسون",
      marketInfo: "بيانات السوق"
    };
    return itemNames[item] || item;
  };

  // Safely check if searchResults is a non-empty object
  const hasSearchResults = searchResults && 
    typeof searchResults === 'object' && 
    Object.keys(searchResults).length > 0;

  if (searchTerm.length === 0 || !hasSearchResults) {
    return null;
  }

  return (
    <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
      <h3 className="font-medium mb-2">نتائج البحث:</h3>
      {searchResults && typeof searchResults === 'object' && 
        Object.keys(searchResults).map(section => {
          const sectionResults = searchResults[section];
          return Array.isArray(sectionResults) && sectionResults.length > 0 ? (
            <div key={section} className="mb-2">
              <p className="text-sm font-medium">{getArabicSectionName(section)}:</p>
              <ul className="text-sm list-disc list-inside">
                {sectionResults.map((item: string) => (
                  <li key={item} className="text-muted-foreground">{getArabicItemName(item)}</li>
                ))}
              </ul>
            </div>
          ) : null;
        })}
    </div>
  );
};
