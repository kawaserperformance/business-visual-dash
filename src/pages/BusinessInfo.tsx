
import React, { useEffect } from "react";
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

  // Prevent infinite updates by only syncing when businessInfo changes
  useEffect(() => {
    if (businessInfo) {
      // Create a local variable to avoid triggering effects when the return value changes
      const updatedInfo = syncParamsWithBusinessInfo(businessInfo);
      
      // No need to do anything with the result - the sync happens inside the context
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
