import React, { createContext, useContext, ReactNode, useEffect, useState } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { useBusinessCalculations } from '@/hooks/useBusinessCalculations';
import { useBusinessData } from '@/hooks/useBusinessData';
import { useLoadBusinessData } from '@/hooks/useLoadBusinessData';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";
import { logActivity } from '@/services/activityService';

const defaultBusinessParams: BusinessParams = {
  monthlyUnits: 1000,
  unitDirectCost: 3500,
  monthlyFixedCost: 60000,
  profitMargin: 0.3,
  variableCostMargin: 0.1,
  marketingCosts: {
    advertisingCostPercentage: 10,
    advertisingTaxRate: 0.14,
    contentProductionCost: 15000,
    influencerCost: 30000,
    marketingTeamCost: 25000,
  },
  funnelDistribution: {
    tofu: 40,
    mofu: 40,
    bofu: 20
  }
};

type BusinessContextType = {
  businessInfo: BusinessInformation | null;
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
  isLoading: boolean;
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => void;
  saveAllData: () => Promise<void>;
  refreshData: () => Promise<void>;
  triggerSync: () => void;
  getDataRelationships: () => Record<string, string[]>;
};

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  
  // Track online status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  // Use our custom hooks for better separation of concerns
  const {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo
  } = useBusinessCalculations(defaultBusinessParams);

  const {
    businessInfo,
    setBusinessInfo,
    isLoading,
    setIsLoading,
    initializeDefaultBusinessInfo,
    updateBusinessInfo: originalUpdateBusinessInfo,
    saveAllData: saveBusinessData,
    lastSavedAt
  } = useBusinessData(businessParams);

  // Enhanced updateBusinessInfo that logs activities
  const updateBusinessInfo = async (field: keyof BusinessInformation, data: any) => {
    // Call the original function
    originalUpdateBusinessInfo(field, data);
    
    // Log activity based on the field being updated
    const activityTitle = {
      basicInfo: 'المعلومات الأساسية',
      productsServices: 'المنتجات والخدمات',
      marketInfo: 'معلومات السوق',
      financialPlan: 'الخطة المالية',
      marketingStrategy: 'استراتيجية التسويق',
    }[field] || field;
    
    try {
      await logActivity({
        action_type: 'business_info_updated',
        title: `تحديث ${activityTitle}`,
        description: `تم تحديث بيانات ${activityTitle}`,
        related_data: { field, updatedAt: new Date().toISOString() }
      });
    } catch (error) {
      console.error("Failed to log activity:", error);
      // Continue execution even if logging fails
    }
  };

  // Load business data on initial mount
  const { refreshData, triggerSync, lastSyncedAt } = useLoadBusinessData(
    isLoading,
    setIsOnline,
    hasPendingChanges,
    setHasPendingChanges,
    setIsLoading,
    businessInfo,
    updateBusinessParams,
    initializeDefaultBusinessInfo,
    setBusinessInfo
  );

  // Save all business data to the database, syncing with latest params first
  const saveAllData = async () => {
    // Sync business info with current params before saving
    const updatedInfo = syncParamsWithBusinessInfo(businessInfo);
    if (updatedInfo) {
      await saveBusinessData(updatedInfo);
      
      // Log activity after successful save
      try {
        await logActivity({
          action_type: 'business_data_saved',
          title: 'حفظ بيانات النشاط',
          description: 'تم حفظ جميع بيانات النشاط التجاري',
          related_data: { 
            savedAt: new Date().toISOString(),
            hasPendingChanges: !isOnline
          }
        });
      } catch (error) {
        console.error("Failed to log activity:", error);
        // Continue execution even if logging fails
      }
      
      if (!isOnline) {
        setHasPendingChanges(true);
        toast.info("تم حفظ التغييرات محلياً، سيتم مزامنتها عند توفر الاتصال");
      } else {
        setHasPendingChanges(false);
      }
    }
  };

  const getDataRelationships = (): Record<string, string[]> => {
    const relationships: Record<string, string[]> = {
      'basicInfo': ['financialPlan', 'marketInfo', 'businessRules'],
      'financialPlan': ['productsServices', 'marketingStrategy', 'businessRules'],
      'productsServices': ['financialPlan', 'marketingStrategy', 'businessRules'],
      'marketInfo': ['marketingStrategy', 'productsServices', 'businessRules'],
      'marketingStrategy': ['financialPlan', 'businessRules'],
      'businessRules': ['basicInfo', 'financialPlan', 'productsServices', 'marketInfo', 'marketingStrategy'],
    };
    
    return relationships;
  };

  useEffect(() => {
    if (businessInfo && !isLoading && !authLoading && user) {
      // If there have been changes and we haven't saved in the last 2 minutes
      const shouldAutoSave = lastSavedAt === null || 
        (new Date().getTime() - lastSavedAt.getTime() > 2 * 60 * 1000);
      
      if (shouldAutoSave) {
        saveAllData();
      }
    }
  }, [businessParams, user?.id]);

  return (
    <BusinessContext.Provider
      value={{
        businessInfo,
        businessParams,
        calculationResults,
        isLoading: isLoading || authLoading,
        isOnline,
        hasPendingChanges,
        lastSyncedAt,
        updateBusinessParams,
        updateBusinessInfo,
        saveAllData,
        refreshData,
        triggerSync,
        getDataRelationships
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

// Custom hook to use the business context
export const useBusinessContext = (): BusinessContextType => {
  const context = useContext(BusinessContext);
  
  if (context === undefined) {
    throw new Error("useBusinessContext must be used within a BusinessProvider");
  }
  
  return context;
};
