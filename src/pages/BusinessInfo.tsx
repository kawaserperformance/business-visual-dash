
import React, { useEffect, useCallback } from "react";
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
  
  // استخدام useCallback لمنع إنشاء نسخ جديدة من الدالة مع كل عملية عرض
  const syncBusinessData = useCallback(() => {
    if (businessInfo) {
      syncParamsWithBusinessInfo(businessInfo);
    }
  }, [businessInfo, syncParamsWithBusinessInfo]);
  
  // تنفيذ المزامنة فقط عند تغير بيانات النشاط التجاري
  useEffect(() => {
    if (businessInfo) {
      syncBusinessData();
    }
  }, [businessInfo, syncBusinessData]);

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

