
import { useRef, useCallback } from "react";
import { toast } from "sonner";
import { BusinessInformation } from "@/types/business-info";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useBusinessImportExport = () => {
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const { updateBusinessInfo, businessInfo, saveAllData } = useBusinessContext();

  const handleExport = useCallback(() => {
    if (!businessInfo) {
      toast.error("لا توجد بيانات للتصدير");
      return;
    }
    
    try {
      // Add additional metadata to the exported file
      const exportData = {
        ...businessInfo,
        _meta: {
          exportDate: new Date().toISOString(),
          version: "1.0"
        }
      };
      
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
      
      // Create a more descriptive filename
      const businessName = businessInfo.basicInfo?.businessName || "business";
      const fileName = `${businessName.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
      
      // Create and trigger download link
      const exportLink = document.createElement("a");
      exportLink.setAttribute("href", dataUri);
      exportLink.setAttribute("download", fileName);
      document.body.appendChild(exportLink);
      exportLink.click();
      document.body.removeChild(exportLink);
      
      toast.success("تم تصدير البيانات بنجاح");
    } catch (error) {
      toast.error("فشل تصدير البيانات");
      console.error("Error exporting data:", error);
    }
  }, [businessInfo]);

  const handleImport = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const result = e.target?.result as string;
        if (!result) {
          throw new Error("فشل قراءة الملف");
        }
        
        const importedData = JSON.parse(result);
        
        // Validate imported data
        if (!validateImportedData(importedData)) {
          toast.error("بيانات الملف غير صالحة أو غير مكتملة");
          return;
        }
        
        toast.loading("جاري استيراد البيانات...", { id: "importing-data" });
        
        // Remove metadata before import
        if (importedData._meta) {
          delete importedData._meta;
        }
        
        // Update each section of the business information
        Object.keys(importedData).forEach(key => {
          const section = key as keyof BusinessInformation;
          updateBusinessInfo(section, importedData[section]);
        });
        
        toast.success("تم استيراد البيانات بنجاح", {
          id: "importing-data",
          duration: 3000,
        });
        
        // Save imported data after a short delay
        if (saveTimeoutRef.current) {
          clearTimeout(saveTimeoutRef.current);
        }
        
        saveTimeoutRef.current = setTimeout(() => {
          saveAllData();
        }, 500);
      } catch (error) {
        toast.error("حدث خطأ أثناء قراءة الملف", {
          id: "importing-data",
          duration: 3000,
        });
        console.error("Error importing data:", error);
      }
    };
    reader.readAsText(file);
  }, [saveAllData, updateBusinessInfo]);

  const validateImportedData = useCallback((data: any): boolean => {
    // Check for required sections
    const requiredSections = [
      'basicInfo',
      'productsServices',
      'marketInfo',
      'financialPlan',
      'marketingStrategy'
    ];
    
    if (requiredSections.some(section => !data[section])) {
      return false;
    }
    
    // Check for basic info required fields
    const basicInfoRequired = ['businessName', 'industry'];
    if (!basicInfoRequired.every(field => 
      data.basicInfo[field] !== undefined && 
      data.basicInfo[field] !== null)) {
      return false;
    }
    
    return true;
  }, []);

  return {
    handleExport,
    handleImport,
  };
};
