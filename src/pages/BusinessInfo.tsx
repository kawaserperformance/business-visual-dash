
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
  
  // Improved synchronization mechanism using useCallback to prevent unnecessary rerenders
  const syncBusinessData = useCallback(() => {
    if (businessInfo) {
      syncParamsWithBusinessInfo(businessInfo);
    }
  }, [businessInfo, syncParamsWithBusinessInfo]);
  
  // Execute synchronization when business data changes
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
