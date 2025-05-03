
import { useEffect } from "react";
import { toast } from "sonner";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { useBusinessTabs } from "./business/useBusinessTabs";
import { useBusinessSave } from "./business/useBusinessSave";
import { useBusinessImportExport } from "./business/useBusinessImportExport";
import { notification, NotificationIds } from "@/utils/notification";

export const useBusinessInfoPage = () => {
  const { 
    businessInfo, 
    updateBusinessInfo, 
    isLoading,
    refreshData,
    getDataRelationships,
    isOnline
  } = useBusinessContext();

  // Use our refactored hooks
  const { activeTab, setActiveTab, completionPercentage } = useBusinessTabs(businessInfo);
  const { handleSave, lastSaveTime, cleanup } = useBusinessSave();
  const { handleExport, handleImport } = useBusinessImportExport();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  // Load business data on initial mount
  useEffect(() => {
    if (!businessInfo && !isLoading) {
      refreshData();
    }
  }, [refreshData, businessInfo, isLoading]);

  // Show welcome message
  useEffect(() => {
    if (businessInfo && !lastSaveTime) {
      // Check if welcome message has been shown before
      const welcomeShown = localStorage.getItem('welcome_message_shown');
      if (!welcomeShown) {
        notification.notify('info', "مرحباً بك في صفحة إدارة بيانات النشاط التجاري", {
          id: NotificationIds.DATA_LOADED,
          description: "يمكنك تعديل معلومات النشاط والتنقل بين الأقسام المختلفة",
          duration: 5000,
        });
        localStorage.setItem('welcome_message_shown', 'true');
      }
    }
  }, [businessInfo, lastSaveTime]);

  // Get data relationships
  const dataRelationships = getDataRelationships();

  return {
    activeTab,
    setActiveTab,
    businessInfo,
    isLoading,
    handleSave,
    handleExport,
    handleImport,
    updateBusinessInfo,
    lastSaveTime,
    completionPercentage,
    dataRelationships,
    isOnline
  };
};
