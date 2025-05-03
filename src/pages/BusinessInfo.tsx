
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { useBusinessInfoPage } from "@/hooks/useBusinessInfoPage";
import { BusinessInfoHeader } from "@/components/business-info/BusinessInfoHeader";
import { BusinessInfoTabs } from "@/components/business-info/BusinessInfoTabs";
import { LoadingState } from "@/components/business-info/LoadingState";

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

  if (isLoading) {
    return (
      <DashboardLayout>
        <LoadingState />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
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
    </DashboardLayout>
  );
};

export default BusinessInfo;
