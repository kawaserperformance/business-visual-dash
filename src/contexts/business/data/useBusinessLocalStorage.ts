
import { useState, useCallback } from 'react';
import { BusinessInformation } from "@/types/business-info";

export function useBusinessLocalStorage() {
  // Debug mode for development
  const DEBUG = false;
  
  const saveToLocalStorage = useCallback((userId: string, info: BusinessInformation) => {
    try {
      localStorage.setItem(`business_info_${userId}`, JSON.stringify(info));
      if (DEBUG) console.log("💾 Saved to localStorage");
      return true;
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      return false;
    }
  }, [DEBUG]);
  
  const loadFromLocalStorage = useCallback((userId: string): BusinessInformation | null => {
    try {
      const data = localStorage.getItem(`business_info_${userId}`);
      if (data) {
        return JSON.parse(data);
      }
      return null;
    } catch (error) {
      console.error("Error loading from localStorage:", error);
      return null;
    }
  }, []);
  
  return {
    saveToLocalStorage,
    loadFromLocalStorage
  };
}
