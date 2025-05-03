
import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode, useRef } from 'react';
import { useBusinessData } from './BusinessDataProvider';
import { useBusinessCalculations } from './BusinessCalculationsProvider';
import { useAuth } from '@/contexts/AuthContext';
import { notification, NotificationIds } from '@/utils/notification';
import { getBusinessInfo, syncBusinessInfo, setupPeriodicSync, setupOnlineListener } from '@/services/businessInfoSupabase';

interface BusinessSyncState {
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSyncedAt: Date | null;
}

interface BusinessSyncContextType extends BusinessSyncState {
  refreshData: () => Promise<void>;
  triggerSync: () => void;
  getDataRelationships: () => any;
  setHasPendingChanges: (hasPendingChanges: boolean) => void;
}

const BusinessSyncContext = createContext<BusinessSyncContextType | undefined>(undefined);

export const BusinessSyncProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const { 
    businessInfo, 
    setBusinessInfo, 
    setIsLoading, 
    isLoading, 
    initializeDefaultBusinessInfo
  } = useBusinessData();
  
  const { updateBusinessParams } = useBusinessCalculations();
  
  const [state, setState] = useState<BusinessSyncState>({
    isOnline: navigator.onLine,
    hasPendingChanges: false,
    lastSyncedAt: null
  });
  
  const syncTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Set online state
  const setIsOnline = useCallback((online: boolean) => {
    setState(prev => ({ ...prev, isOnline: online }));
  }, []);

  // Set pending changes flag
  const setHasPendingChanges = useCallback((pending: boolean) => {
    setState(prev => ({ ...prev, hasPendingChanges: pending }));
  }, []);

  // Get local business info
  const getLocalBusinessInfo = useCallback((userId: string) => {
    try {
      const localData = localStorage.getItem(`business_info_${userId}`);
      if (localData) {
        return JSON.parse(localData);
      }
    } catch (error) {
      console.error("Error reading local business info:", error);
    }
    return null;
  }, []);

  // Refresh data from server or local storage
  const refreshData = useCallback(async () => {
    try {
      setIsLoading(true);
      
      if (!user) {
        console.log("No authenticated user, using default data");
        if (!businessInfo) {
          initializeDefaultBusinessInfo();
        }
        setIsLoading(false);
        return;
      }
      
      // Try getting data from server
      const serverData = await getBusinessInfo(user.id);
      
      // Use local data if no server data
      const finalData = serverData || getLocalBusinessInfo(user.id);
      
      if (finalData) {
        setBusinessInfo(finalData);
        
        // Sync business params
        const financialPlan = finalData.financialPlan;
        const marketingStrategy = finalData.marketingStrategy;
        const productsServices = finalData.productsServices;
        
        updateBusinessParams({
          monthlyUnits: financialPlan.expectedMonthlyUnits || 1000,
          unitDirectCost: productsServices.averageUnitCost || 3500,
          monthlyFixedCost: financialPlan.monthlyFixedCost || 60000,
          profitMargin: (productsServices.averageProfitMargin / 100) || 0.3,
          variableCostMargin: (financialPlan.monthlyVariableCostMargin / 100) || 0.1,
          marketingCosts: {
            advertisingCostPercentage: marketingStrategy?.advertisingCostPercentage || 10,
            advertisingTaxRate: 0.14,
            contentProductionCost: marketingStrategy?.contentProductionCost || 15000,
            influencerCost: marketingStrategy?.influencerMarketingCost || 30000,
            marketingTeamCost: marketingStrategy?.marketingTeamCost || 25000,
          }
        });
        
        setState(prev => ({ 
          ...prev, 
          lastSyncedAt: new Date(),
          hasPendingChanges: false
        }));
        
        notification.success("تم تحميل البيانات", {
          description: "تم تحميل بيانات النشاط التجاري بنجاح"
        });
      } else if (!businessInfo) {
        // Initialize default data if no data found
        initializeDefaultBusinessInfo();
        notification.info("تم تهيئة البيانات الافتراضية", {
          description: "لم نتمكن من العثور على بيانات محفوظة"
        });
      }
    } catch (error) {
      console.error("Error loading business data:", error);
      notification.error("خطأ في تحميل البيانات", {
        description: "لم نتمكن من تحميل البيانات المحفوظة."
      });
      
      // Initialize default data on error
      if (!businessInfo) {
        initializeDefaultBusinessInfo();
      }
    } finally {
      setIsLoading(false);
    }
  }, [user, businessInfo, setIsLoading, initializeDefaultBusinessInfo, getLocalBusinessInfo, setBusinessInfo, updateBusinessParams]);

  // Trigger manual sync
  const triggerSync = useCallback(() => {
    if (syncTimeoutRef.current) {
      clearTimeout(syncTimeoutRef.current);
    }
    
    if (user) {
      const timeoutId = setTimeout(async () => {
        const syncedData = await syncBusinessInfo(user.id);
        if (syncedData) {
          setBusinessInfo(syncedData);
          setState(prev => ({ 
            ...prev,
            lastSyncedAt: new Date(),
            hasPendingChanges: false
          }));
        }
      }, 500);
      
      syncTimeoutRef.current = timeoutId;
    }
  }, [user, setBusinessInfo]);

  // Get data relationships
  const getDataRelationships = useCallback(() => {
    return {
      'basicInfo': ['productsServices', 'marketInfo', 'financialPlan'],
      'productsServices': ['financialPlan', 'marketingStrategy'],
      'marketInfo': ['marketingStrategy', 'financialPlan'],
      'financialPlan': ['productsServices', 'marketingStrategy'],
      'marketingStrategy': ['financialPlan']
    };
  }, []);

  // Setup data sync on user change
  useEffect(() => {
    if (user) {
      // Setup periodic sync
      const stopPeriodicSync = setupPeriodicSync(user.id, (newSyncTime) => {
        setState(prev => ({ 
          ...prev, 
          lastSyncedAt: newSyncTime,
          hasPendingChanges: false
        }));
      });
      
      // Setup online/offline listener
      const stopOnlineListener = setupOnlineListener(user.id, (online) => {
        setIsOnline(online);
        if (online && state.hasPendingChanges) {
          triggerSync();
        }
      });
      
      // Initial data load
      refreshData();
      
      return () => {
        stopPeriodicSync();
        stopOnlineListener();
        
        if (syncTimeoutRef.current) {
          clearTimeout(syncTimeoutRef.current);
        }
      };
    } else {
      // Initial load without user
      refreshData();
    }
  }, [user?.id, refreshData, triggerSync, state.hasPendingChanges, setIsOnline]);

  return (
    <BusinessSyncContext.Provider
      value={{
        ...state,
        refreshData,
        triggerSync,
        getDataRelationships,
        setHasPendingChanges
      }}
    >
      {children}
    </BusinessSyncContext.Provider>
  );
};

export const useBusinessSync = () => {
  const context = useContext(BusinessSyncContext);
  
  if (context === undefined) {
    throw new Error("useBusinessSync must be used within a BusinessSyncProvider");
  }
  
  return context;
};
