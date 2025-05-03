
import React, { createContext, useContext, ReactNode, useState, useRef, useCallback } from 'react';
import { BusinessInformation } from "@/types/business-info";
import { useBusinessCalculations } from '@/hooks/useBusinessCalculations';
import { useBusinessData } from '@/hooks/useBusinessData';
import { useLoadBusinessData } from '@/hooks/useLoadBusinessData';
import { useAuth } from '@/contexts/AuthContext';
import { notification, NotificationIds } from "@/utils/notification";
import { BusinessContextType, defaultBusinessParams } from './types';
import { getDataRelationships, logBusinessDataSave, logBusinessInfoUpdate } from './utils';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useBusinessAutoSave } from '@/hooks/useBusinessAutoSave';
import { useDebouncedNotification } from '@/hooks/useDebouncedNotification';
import { useDebounce } from '@/hooks/useDebounce';

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const { isOnline, setIsOnline } = useOnlineStatus();
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  const saveInProgressRef = useRef(false);
  const { debouncedNotify } = useDebouncedNotification(500);
  
  // Use our custom hooks for better separation of concerns
  const {
    businessParams,
    calculationResults,
    updateBusinessParams,
    syncParamsWithBusinessInfo: originalSyncParams,
    syncBusinessInfoWithParams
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

  // Debounce the business info updates to avoid excessive renders
  const debouncedBusinessInfo = useDebounce(businessInfo, 300);
  
  // Enhanced updateBusinessInfo that logs activities and syncs with params
  const updateBusinessInfo = useCallback(async (field: keyof BusinessInformation, data: any) => {
    // Call the original function to update business info
    originalUpdateBusinessInfo(field, data);
    
    // Sync the updated business info with params if we're updating fields that affect calculations
    const calculationRelatedFields = ['financialPlan', 'productsServices', 'marketingStrategy'];
    if (calculationRelatedFields.includes(field)) {
      const updatedBusinessInfo = {
        ...businessInfo,
        [field]: data
      } as BusinessInformation;
      
      // Update business params to reflect changes in business info
      const updatedParams = syncBusinessInfoWithParams(updatedBusinessInfo);
      updateBusinessParams(updatedParams);
    }
    
    // Set pending changes flag
    setHasPendingChanges(true);
    
    // Log activity based on the field being updated
    await logBusinessInfoUpdate(field);
  }, [businessInfo, originalUpdateBusinessInfo, syncBusinessInfoWithParams, updateBusinessParams]);

  // Enhanced sync business info with params
  const syncParamsWithBusinessInfo = useCallback((updatedInfo: BusinessInformation) => {
    // Create a copy and sync with the latest business params
    const synced = originalSyncParams(updatedInfo);
    
    // Update the business info with the synced data
    if (synced) {
      setBusinessInfo(synced);
    }
    
    return synced;
  }, [originalSyncParams, setBusinessInfo]);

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
  const saveAllData = useCallback(async () => {
    // Prevent concurrent save operations
    if (saveInProgressRef.current) {
      // Show info notification that a save is already in progress
      debouncedNotify('info', "الحفظ قيد التنفيذ", NotificationIds.MANUAL_SAVE, {
        description: "يرجى الانتظار حتى اكتمال عملية الحفظ الحالية"
      });
      return false;
    }
    
    try {
      saveInProgressRef.current = true;
      setIsLoading(true);
      
      // Sync business info with current params before saving
      const updatedInfo = syncParamsWithBusinessInfo(businessInfo);
      
      if (!updatedInfo) {
        throw new Error("فشل في تحضير البيانات للحفظ");
      }
      
      // Show loading notification
      notification.notify('info', "جارٍ حفظ البيانات...", {
        id: NotificationIds.MANUAL_SAVE,
        duration: 3000
      });
      
      await saveBusinessData(updatedInfo);
      
      // Log activity after successful save
      await logBusinessDataSave(isOnline);
      
      if (!isOnline) {
        setHasPendingChanges(true);
        notification.notify('warning', "تم حفظ التغييرات محلياً", {
          id: NotificationIds.MANUAL_SAVE,
          description: "سيتم مزامنتها عند توفر الاتصال"
        });
      } else {
        setHasPendingChanges(false);
        notification.notify('success', "تم حفظ البيانات بنجاح", {
          id: NotificationIds.MANUAL_SAVE
        });
      }
      
      return true;
    } catch (error) {
      console.error("Error saving data:", error);
      notification.notify('error', "فشل حفظ البيانات", {
        id: NotificationIds.MANUAL_SAVE,
        description: error instanceof Error ? error.message : "حدث خطأ غير متوقع"
      });
      return false;
    } finally {
      setIsLoading(false);
      saveInProgressRef.current = false;
    }
  }, [businessInfo, debouncedNotify, isOnline, saveBusinessData, setIsLoading, syncParamsWithBusinessInfo]);

  // Setup auto-save functionality
  useBusinessAutoSave({
    businessInfo: debouncedBusinessInfo,
    isLoading,
    authLoading,
    lastSavedAt,
    user,
    businessParams,
    saveAllData
  });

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
        getDataRelationships,
        syncParamsWithBusinessInfo,
        syncBusinessInfoWithParams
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
