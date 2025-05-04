
import React, { Suspense, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { BusinessInformation } from "@/types/business-info";
import { BusinessAlerts } from "@/components/business-info/alerts/BusinessAlerts";
import { BusinessInfoHeader } from "@/components/business-info/BusinessInfoHeader";
import { BusinessSidebar } from "@/components/business-info/navigation/BusinessSidebar";
import { BusinessLoadingSkeleton } from "@/components/business-info/layout/BusinessLoadingSkeleton";
import { getCompletionData } from "./CompletionCalculator";
import { useComponentLoadTime } from "@/hooks/use-performance";

interface BusinessInfoContentProps {
  businessInfo: BusinessInformation;
  isLoading: boolean;
  isOnline: boolean;
  hasPendingChanges: boolean;
  lastSaveTime: Date | null;
  handleSave: () => void;
  handleExport: () => void;
  handleImport: () => void;
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  scheduleAutoSave: () => void;
  refreshData: () => Promise<void>;
  isMobile: boolean;
}

export const BusinessInfoContent: React.FC<BusinessInfoContentProps> = ({
  businessInfo,
  isLoading,
  isOnline,
  hasPendingChanges,
  lastSaveTime,
  handleSave,
  handleExport,
  handleImport,
  updateBusinessInfo,
  scheduleAutoSave,
  refreshData,
  isMobile
}) => {
  // قياس وقت تحميل المكون
  useComponentLoadTime('BusinessInfoContent');
  
  const navigate = useNavigate();
  const location = useLocation();
  
  // حساب نسب اكتمال البيانات
  const completionData = getCompletionData(businessInfo);
  
  // تحديد القسم الحالي من المسار
  const currentSection = location.pathname.split('/').pop() || 'summary';
  
  // توجيه المستخدم إلى صفحة الملخص عند الدخول للمسار الرئيسي
  useEffect(() => {
    if (location.pathname === '/business-info') {
      navigate('/business-info/summary');
    }
  }, [location.pathname, navigate]);

  return (
    <div className="space-y-6 animate-fade-in">
      <BusinessInfoHeader 
        onSave={handleSave} 
        onExport={handleExport}
        onImport={handleImport}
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
              <Outlet context={{ 
                updateBusinessInfo, 
                completionData, 
                businessInfo, 
                scheduleAutoSave, 
                refreshData,
                isLoading 
              }} />
            </Suspense>
          </div>
        </Card>
      </div>
    </div>
  );
};
