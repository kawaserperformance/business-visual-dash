
import { useState, useEffect } from "react";
import { BusinessInformation } from "@/types/business-info";
import { toast } from "sonner";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useBusinessInfoPage = () => {
  const [activeTab, setActiveTab] = useState("summary");
  const { 
    businessInfo, 
    updateBusinessInfo, 
    saveAllData, 
    isLoading,
    refreshData
  } = useBusinessContext();

  // Load business info on mount
  useEffect(() => {
    if (!businessInfo && !isLoading) {
      refreshData();
    }
  }, [refreshData, businessInfo, isLoading]);

  const handleSave = async () => {
    if (!businessInfo) return;
    
    try {
      await saveAllData();
      toast.success("تم حفظ بيانات النشاط التجاري بنجاح");
    } catch (error) {
      toast.error("حدث خطأ أثناء حفظ البيانات");
    }
  };

  const handleExport = () => {
    if (!businessInfo) return;
    
    const dataStr = JSON.stringify(businessInfo, null, 2);
    const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
    
    const exportLink = document.createElement("a");
    exportLink.setAttribute("href", dataUri);
    exportLink.setAttribute("download", "business-info.json");
    document.body.appendChild(exportLink);
    exportLink.click();
    document.body.removeChild(exportLink);
    
    toast.success("تم تصدير البيانات بنجاح");
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string);
        
        // Update each section of the business information
        Object.keys(importedData).forEach(key => {
          const section = key as keyof BusinessInformation;
          updateBusinessInfo(section, importedData[section]);
        });
        
        toast.success("تم استيراد البيانات بنجاح");
        handleSave();
      } catch (error) {
        toast.error("حدث خطأ أثناء قراءة الملف");
      }
    };
    reader.readAsText(file);
  };

  return {
    activeTab,
    setActiveTab,
    businessInfo,
    isLoading,
    handleSave,
    handleExport,
    handleImport,
    updateBusinessInfo,
  };
};
