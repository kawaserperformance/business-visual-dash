
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { AnimatePresence } from "framer-motion";
import { useResponsive } from "@/hooks/use-responsive";
import { useBusinessSearch } from "@/hooks/useBusinessSearch";

// Import our new components
import { SearchBar } from "@/components/business-info/SearchBar";
import { SearchResults } from "@/components/business-info/SearchResults";
import { HeaderActions } from "@/components/business-info/HeaderActions";
import { BusinessTabs } from "@/components/business-info/BusinessTabs";
import { BusinessTabContent } from "@/components/business-info/BusinessTabContent";
import { FooterActions } from "@/components/business-info/FooterActions";

export default function UnifiedBusinessEdit() {
  const navigate = useNavigate();
  const { isMobile } = useResponsive();
  const { 
    businessInfo,
    updateBusinessInfo,
    saveAllData,
    refreshData,
    isLoading,
    hasPendingChanges,
    lastSyncedAt
  } = useBusinessContext();
  
  const [activeTab, setActiveTab] = useState("basic-info");
  const [searchTerm, setSearchTerm] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  
  // Now using the hook correctly with a single argument
  const searchResults = useBusinessSearch(searchTerm);

  // Load business data on initial mount only
  useEffect(() => {
    // Only refresh data once when the component mounts and if needed
    if (!businessInfo && !isLoading) {
      refreshData();
    }
  }, []); // Empty dependency array to run only on mount

  const handleTabChange = (value: string) => {
    setActiveTab(value);
  };

  const handleSave = async (isAutoSave = false) => {
    if (isSaving) return;

    setIsSaving(true);
    try {
      await saveAllData();
      if (!isAutoSave) {
        toast.success("تم حفظ بيانات النشاط التجاري");
      }
    } catch (error) {
      console.error("Error saving data:", error);
      toast.error("حدث خطأ أثناء حفظ البيانات");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRefresh = async () => {
    try {
      await refreshData();
      toast.success("تم تحديث البيانات بنجاح");
    } catch (error) {
      toast.error("حدث خطأ أثناء تحديث البيانات");
    }
  };

  const handleExport = () => {
    if (!businessInfo) return;
    
    try {
      const dataStr = JSON.stringify(businessInfo, null, 2);
      const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
      
      const exportFileDefaultName = `business_data_${new Date().toISOString().split('T')[0]}.json`;
      
      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();
      
      toast.success("تم تصدير البيانات بنجاح");
    } catch (error) {
      toast.error("حدث خطأ أثناء تصدير البيانات");
      console.error("Export error:", error);
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const importedData = JSON.parse(event.target?.result as string);
          
          // Basic validation to ensure we have the expected structure
          if (
            importedData.basicInfo && 
            importedData.productsServices && 
            importedData.marketInfo &&
            importedData.financialPlan &&
            importedData.marketingStrategy
          ) {
            // Update each section separately
            await updateBusinessInfo('basicInfo', importedData.basicInfo);
            await updateBusinessInfo('productsServices', importedData.productsServices);
            await updateBusinessInfo('marketInfo', importedData.marketInfo);
            await updateBusinessInfo('financialPlan', importedData.financialPlan);
            await updateBusinessInfo('marketingStrategy', importedData.marketingStrategy);
            
            toast.success("تم استيراد البيانات بنجاح");
            handleSave();
          } else {
            toast.error("ملف البيانات غير صالح، يرجى التحقق من بنية الملف");
          }
        } catch (error) {
          toast.error("حدث خطأ أثناء استيراد البيانات");
          console.error("Import error:", error);
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleReturn = () => {
    navigate('/business-info/summary');
  };
  
  // Loading state
  if (isLoading || !businessInfo) {
    return (
      <div dir="rtl" className="flex items-center justify-center h-64">
        <p className="text-lg">جاري تحميل البيانات...</p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">تعديل بيانات النشاط التجاري</h1>
          <p className="text-muted-foreground mt-1">
            يمكنك تعديل جميع بيانات النشاط الخاص بك من هنا
          </p>
        </div>
        
        <HeaderActions 
          handleReturn={handleReturn}
          handleRefresh={handleRefresh}
          handleExport={handleExport}
          handleImport={handleImport}
          handleSave={() => handleSave()}
          isLoading={isLoading}
          isSaving={isSaving}
          hasPendingChanges={hasPendingChanges}
        />
      </div>

      <SearchResults 
        searchTerm={searchTerm}
        searchResults={searchResults} 
      />

      <SearchBar 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Card className="bg-white dark:bg-card p-6 border border-border/50 shadow-sm">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full" dir="rtl">
          <BusinessTabs 
            activeTab={activeTab} 
            onTabChange={handleTabChange} 
          />
          
          <AnimatePresence mode="wait">
            <TabsContent value={activeTab} className="p-1 focus-visible:outline-none focus-visible:ring-0">
              <BusinessTabContent 
                activeTab={activeTab}
                businessInfo={businessInfo}
                updateBusinessInfo={updateBusinessInfo}
              />
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </Card>
      
      <FooterActions 
        hasPendingChanges={hasPendingChanges}
        handleRefresh={handleRefresh}
        handleSave={() => handleSave()}
        isSaving={isSaving}
        lastSyncedAt={lastSyncedAt}
      />
    </div>
  );
}
