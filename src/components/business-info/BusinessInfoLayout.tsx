
import React, { useEffect, useRef, lazy, Suspense } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { BusinessInfoHeader } from "@/components/business-info/BusinessInfoHeader";
import { useBusinessSave } from "@/hooks/business/useBusinessSave";
import { useBusinessImportExport } from "@/hooks/business/useBusinessImportExport";
import { Card } from "@/components/ui/card";
import { notification, NotificationIds } from "@/utils/notification";
import { useDebouncedNotification } from "@/hooks/useDebouncedNotification";
import { useMediaQuery } from "@/hooks/use-media-query";
import { BusinessSidebar } from "./navigation/BusinessSidebar";
import { BusinessAlerts } from "./alerts/BusinessAlerts";
import { BusinessLoadingSkeleton } from "./layout/BusinessLoadingSkeleton";
import { useComponentLoadTime } from "@/hooks/use-performance";

// تحميل كسول للمكونات الثانوية للتحسين الأداء
const SkeletonFallback = () => <div className="animate-pulse h-20 bg-muted rounded-md"></div>;

export function BusinessInfoLayout() {
  // قياس وقت تحميل المكون
  useComponentLoadTime('BusinessInfoLayout');
  
  const isMobile = useMediaQuery("(max-width: 640px)");
  const navigate = useNavigate();
  const location = useLocation();
  const { debouncedNotify } = useDebouncedNotification();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const {
    businessInfo,
    isLoading,
    hasPendingChanges,
    isOnline,
    updateBusinessInfo,
    refreshData,
  } = useBusinessContext();
  
  const { handleSave, lastSaveTime, cleanup, scheduleAutoSave } = useBusinessSave();
  const { handleExport, handleImport } = useBusinessImportExport();

  // تنفيذ تحميل البيانات عند الحاجة فقط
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
  
  // Calculate completion percentage for each section - مع تحسين الأداء
  const getCompletionData = () => {
    if (!businessInfo) return {
      totalPercentage: 0,
      sections: {}
    };
    
    const sections = {
      "basic-info": calculateSectionCompletion(businessInfo.basicInfo, [
        "businessName", "industry", "description", "foundedDate", 
        "employeesCount", "location", "contactInfo.email"
      ]),
      "products-services": calculateSectionCompletion(businessInfo.productsServices, [
        "items", "averageUnitCost", "averageSellingPrice", "averageProfitMargin"
      ]),
      "market-info": calculateSectionCompletion(businessInfo.marketInfo, [
        "targetMarket", "marketSize", "competitors", "marketShare", "marketGrowthRate", "targetAudience"
      ]),
      "financial-plan": calculateSectionCompletion(businessInfo.financialPlan, [
        "monthlyFixedCost", "monthlyVariableCostMargin", "expectedMonthlyUnits",
        "expectedRevenueGrowth", "initialInvestment", "breakEvenTimeframe"
      ]),
      "marketing-strategy": calculateSectionCompletion(businessInfo.marketingStrategy, [
        "channels", "marketingBudget", "advertisingCostPercentage", 
        "contentProductionCost", "influencerMarketingCost", "marketingTeamCost"
      ])
    };
    
    // Calculate overall percentage
    const totalValues = Object.values(sections) as number[];
    const totalPercentage = totalValues.length > 0 ? 
      Math.round(totalValues.reduce((sum, value) => sum + value, 0) / totalValues.length) : 0;
    
    return {
      totalPercentage,
      sections
    };
  };
  
  // Helper to calculate completion percentage for a section - بتحسينات للأداء
  const calculateSectionCompletion = (data: any, fields: string[]) => {
    if (!data) return 0;
    
    let filledFields = 0;
    
    for (const field of fields) {
      const nestedFields = field.split('.');
      
      if (nestedFields.length > 1) {
        // Handle nested fields
        let nested = data;
        let isValid = true;
        
        for (const nestedField of nestedFields) {
          if (!nested || nested[nestedField] === undefined) {
            isValid = false;
            break;
          }
          nested = nested[nestedField];
        }
        
        if (isValid && nested !== undefined && 
            (
              (typeof nested === 'string' && nested.trim() !== '') || 
              (Array.isArray(nested) && nested.length > 0) || 
              (typeof nested === 'number' && nested > 0) ||
              (typeof nested === 'boolean')
            )
          ) {
          filledFields++;
        }
      } else {
        // Handle simple fields
        if (data[field] !== undefined && 
            (
              (typeof data[field] === 'string' && data[field].trim() !== '') || 
              (Array.isArray(data[field]) && data[field].length > 0) || 
              (typeof data[field] === 'number' && data[field] > 0) ||
              (typeof data[field] === 'boolean')
            )
          ) {
          filledFields++;
        }
      }
    }
    
    return Math.round((filledFields / fields.length) * 100);
  };
  
  const completionData = getCompletionData();
  
  // Check current section from URL
  const currentSection = location.pathname.split('/').pop() || 'summary';
  
  // Redirects from root business-info to summary page
  useEffect(() => {
    if (location.pathname === '/business-info') {
      navigate('/business-info/summary');
    }
  }, [location.pathname, navigate]);
  
  // Show welcome notification when visiting for first time - مع تأخير مناسب
  useEffect(() => {
    let welcomeTimer: NodeJS.Timeout;
    
    if (businessInfo && !lastSaveTime) {
      // Check if welcome message has been shown before
      const welcomeShown = localStorage.getItem('welcome_message_shown');
      
      if (!welcomeShown) {
        welcomeTimer = setTimeout(() => {
          debouncedNotify('info', "مرحباً بك في إدارة بيانات النشاط التجاري", 
            NotificationIds.DATA_LOADED, 
            { description: "يمكنك تعديل معلومات النشاط والتنقل بين الأقسام المختلفة" }
          );
          localStorage.setItem('welcome_message_shown', 'true');
        }, 1000); // تأخير 1 ثانية لتحسين تجربة المستخدم
      }
    }
    
    return () => {
      if (welcomeTimer) clearTimeout(welcomeTimer);
    };
  }, [businessInfo, lastSaveTime, debouncedNotify]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  if (isLoading) {
    return <BusinessLoadingSkeleton />;
  }

  // Create a wrapper function that triggers file upload and passes the event to handleImport
  const handleImportWrapper = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Handle the actual file change event
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleImport(event);
    
    // Reset the file input value so the same file can be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // إضافة رسالة توضيحية إذا كانت البيانات فارغة
  if (!businessInfo) {
    return (
      <div className="p-6">
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">بيانات النشاط التجاري</h2>
          <div className="text-center p-8 space-y-4">
            <p className="text-lg">لم يتم العثور على بيانات النشاط التجاري</p>
            <button 
              onClick={refreshData}
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90"
            >
              تحميل البيانات
            </button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hidden file input for import functionality */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".json"
        className="hidden"
      />
      
      <BusinessInfoHeader 
        onSave={handleSave} 
        onExport={handleExport}
        onImport={handleImportWrapper}
        completionPercentage={completionData.totalPercentage}
        lastSaveTime={lastSaveTime}
        isOnline={isOnline}
        hasPendingChanges={hasPendingChanges}
      />

      <BusinessAlerts 
        isOnline={isOnline}
        hasPendingChanges={hasPendingChanges}
        completionPercentage={completionData.totalPercentage}
        handleSave={handleSave}
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* القائمة الجانبية للتنقل */}
        <BusinessSidebar 
          currentSection={currentSection}
          sectionsCompletion={completionData.sections}
          isMobile={isMobile}
        />
        
        {/* محتوى الصفحة الرئيسي */}
        <Card className={`md:col-span-9 ${isMobile ? 'p-2' : 'p-6'}`}>
          <div className="animate-content-fade">
            <Suspense fallback={<BusinessLoadingSkeleton />}>
              <Outlet context={{ updateBusinessInfo, completionData, businessInfo, scheduleAutoSave, refreshData }} />
            </Suspense>
          </div>
        </Card>
      </div>
    </div>
  );
}
