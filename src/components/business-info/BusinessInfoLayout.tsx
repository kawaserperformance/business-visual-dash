
import React, { useEffect, useRef, Suspense } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { useBusinessSave } from "@/hooks/business/useBusinessSave";
import { useBusinessImportExport } from "@/hooks/business/useBusinessImportExport";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useDebouncedNotification } from "@/hooks/useDebouncedNotification";
import { notification, NotificationIds } from "@/utils/notification";
import { useComponentLoadTime } from "@/hooks/use-performance";
import { BusinessLoadingSkeleton } from "./layout/BusinessLoadingSkeleton";
import { BusinessInfoEmptyState } from "./layout/BusinessInfoEmptyState";
import { BusinessInfoContent } from "./layout/BusinessInfoContent";
import { BusinessInfoFileUpload } from "./layout/BusinessInfoFileUpload";
import { FormChangeMonitor } from "./FormChangeMonitor";

export function BusinessInfoLayout() {
  // قياس وقت تحميل المكون
  useComponentLoadTime('BusinessInfoLayout');
  
  // استدعاء الهوكس الأساسية
  const isMobile = useMediaQuery("(max-width: 640px)");
  const { debouncedNotify } = useDebouncedNotification();
  
  const {
    businessInfo,
    isLoading,
    hasPendingChanges,
    isOnline,
    updateBusinessInfo,
    refreshData,
  } = useBusinessContext();
  
  // استدعاء هوكس متخصصة للبيانات
  const { handleSave, lastSaveTime, cleanup, scheduleAutoSave } = useBusinessSave();
  const { handleExport, handleImport, fileInputRef } = useBusinessImportExport();

  // تنفيذ تحميل البيانات عند الحاجة
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (!businessInfo && !isLoading) {
      timeoutId = setTimeout(() => {
        console.log("No business data found, refreshing data...");
        refreshData();
      }, 100); // تأخير قصير لتجنب التحميل المتعدد
    }
    
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [businessInfo, isLoading, refreshData]);
  
  // عرض رسالة ترحيبية عند زيارة الصفحة لأول مرة
  useEffect(() => {
    let welcomeTimer: NodeJS.Timeout;
    
    if (businessInfo && !lastSaveTime) {
      // التحقق من عرض رسالة الترحيب من قبل
      const welcomeShown = localStorage.getItem('welcome_message_shown');
      
      if (!welcomeShown) {
        welcomeTimer = setTimeout(() => {
          debouncedNotify('info', "مرحباً بك في إدارة بيانات النشاط التجاري", 
            NotificationIds.DATA_LOADED, 
            { description: "يمكنك تعديل معلومات النشاط والتنقل بين الأقسام المختلفة" }
          );
          localStorage.setItem('welcome_message_shown', 'true');
        }, 1000);
      }
    }
    
    return () => {
      if (welcomeTimer) clearTimeout(welcomeTimer);
    };
  }, [businessInfo, lastSaveTime, debouncedNotify]);
  
  // تنظيف الموارد عند إلغاء تحميل المكون
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);
  
  // Handler for file input change - explicitly typed wrapper function to fix the type error
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleImport(event);
  };
  
  // حالة تحميل البيانات
  if (isLoading && !businessInfo) {
    return <BusinessLoadingSkeleton />;
  }
  
  // عرض حالة عدم وجود بيانات
  if (!businessInfo) {
    return <BusinessInfoEmptyState refreshData={refreshData} isLoading={isLoading} />;
  }

  return (
    <>
      <BusinessInfoContent
        businessInfo={businessInfo}
        isLoading={isLoading}
        isOnline={isOnline}
        hasPendingChanges={hasPendingChanges}
        lastSaveTime={lastSaveTime}
        handleSave={handleSave}
        handleExport={handleExport}
        handleImport={() => fileInputRef.current?.click()}
        updateBusinessInfo={updateBusinessInfo}
        scheduleAutoSave={scheduleAutoSave}
        refreshData={refreshData}
        isMobile={isMobile}
      />
      
      {/* Add the form change monitor to provide visual feedback */}
      <FormChangeMonitor 
        pendingChanges={hasPendingChanges}
        isOnline={isOnline}
        lastSaveTime={lastSaveTime}
        autoSaveEnabled={true}
      />
      
      {/* File upload dialog for import functionality */}
      <BusinessInfoFileUpload onFileChange={handleFileChange} />
    </>
  );
}
