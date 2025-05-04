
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
import { motion } from "framer-motion";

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

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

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
    <motion.div 
      className="space-y-6"
      initial="hidden"
      animate="visible"
      variants={contentVariants}
    >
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
        {/* القائمة الجانبية للتنقل - الآن في شكل أصغر وموضعها اختياري */}
        <div className="md:col-span-3 lg:col-span-3">
          <BusinessSidebar 
            currentSection={currentSection}
            sectionsCompletion={completionData.sections}
            isMobile={isMobile}
          />
        </div>
        
        {/* محتوى الصفحة الرئيسي */}
        <Card className={`md:col-span-9 lg:col-span-9 ${isMobile ? 'p-2' : 'p-6'} border border-border/50 shadow-sm bg-white dark:bg-card`}>
          <motion.div 
            className="animate-content-fade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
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
          </motion.div>
        </Card>
      </div>
    </motion.div>
  );
};
