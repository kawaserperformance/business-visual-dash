
import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useBusinessInfoPage } from "@/hooks/useBusinessInfoPage";
import { BusinessInfoHeader } from "@/components/business-info/BusinessInfoHeader";
import { BusinessInfoTabs } from "@/components/business-info/BusinessInfoTabs";
import { LoadingState } from "@/components/business-info/LoadingState";
import { useBusinessContext } from "@/contexts/BusinessContext";

const BusinessInfo = () => {
  const {
    activeTab,
    setActiveTab,
    businessInfo,
    isLoading,
    handleSave,
    handleExport,
    handleImport,
    updateBusinessInfo,
  } = useBusinessInfoPage();
  
  const { syncParamsWithBusinessInfo } = useBusinessContext();
  
  // استخدام useRef للتحكم في المزامنة وتجنب التحديثات المستمرة
  const isSyncing = useRef(false);

  // مزامنة معلومات النشاط التجاري مع المعلمات عند تغيير البيانات
  useEffect(() => {
    if (businessInfo && !isSyncing.current) {
      isSyncing.current = true;
      // تنفيذ المزامنة مع تجنب إعادة التشغيل المستمرة
      syncParamsWithBusinessInfo(businessInfo);
      // السماح بالمزامنة التالية بعد انتهاء هذه المزامنة
      setTimeout(() => {
        isSyncing.current = false;
      }, 100);
    }
  }, [businessInfo, syncParamsWithBusinessInfo]);

  if (isLoading) {
    return <LoadingState />;
  }

  return (
    <div className="space-y-6">
      <BusinessInfoHeader 
        onSave={handleSave} 
        onExport={handleExport}
        onImport={handleImport}
      />

      <Card>
        <CardContent className="p-6">
          {businessInfo && (
            <BusinessInfoTabs 
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              businessInfo={businessInfo}
              updateBusinessInfo={updateBusinessInfo}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BusinessInfo;
