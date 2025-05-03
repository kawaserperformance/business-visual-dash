
import React, { useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useBusinessInfoPage } from "@/hooks/useBusinessInfoPage";
import { BusinessInfoHeader } from "@/components/business-info/BusinessInfoHeader";
import { BusinessInfoTabs } from "@/components/business-info/BusinessInfoTabs";
import { LoadingState } from "@/components/business-info/LoadingState";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";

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
    lastSaveTime,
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

  // عرض رسالة ترحيب للمستخدم عند فتح الصفحة لأول مرة
  useEffect(() => {
    if (businessInfo && !lastSaveTime) {
      toast.info("مرحباً بك في صفحة إدارة بيانات النشاط التجاري", {
        description: "يمكنك تعديل معلومات النشاط والتنقل بين الأقسام المختلفة",
        duration: 5000,
      });
    }
  }, [businessInfo, lastSaveTime]);

  if (isLoading) {
    return <LoadingState />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <BusinessInfoHeader 
        onSave={handleSave} 
        onExport={handleExport}
        onImport={handleImport}
      />

      <Card className="border-transparent shadow-md hover:shadow-lg transition-shadow duration-300">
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
