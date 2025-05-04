
import { useCallback, useRef } from "react";
import { BusinessInformation } from "@/types/business-info";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";

/**
 * A hook to handle importing and exporting business data
 * @returns Functions for handling import and export
 */
export const useBusinessImportExport = () => {
  const { businessInfo, updateBusinessInfo } = useBusinessContext();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Export business data to JSON file
  const handleExport = useCallback(() => {
    if (!businessInfo) {
      toast.error("لا توجد بيانات للتصدير");
      return;
    }
    
    try {
      // Create a data URL containing the JSON data
      const dataStr = JSON.stringify(businessInfo, null, 2);
      const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
      
      // Create a virtual link and trigger a download
      const exportLink = document.createElement("a");
      exportLink.setAttribute("href", dataUri);
      exportLink.setAttribute("download", `business_data_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(exportLink);
      
      exportLink.click();
      document.body.removeChild(exportLink);
      
      toast.success("تم تصدير البيانات بنجاح");
    } catch (error) {
      console.error("Error exporting business data:", error);
      toast.error("حدث خطأ أثناء تصدير البيانات");
    }
  }, [businessInfo]);

  // Import business data from JSON file
  const handleImport = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    
    if (!file) {
      return;
    }
    
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedData = JSON.parse(content) as BusinessInformation;
        
        // Basic validation that the imported data matches our expected format
        if (!importedData || !importedData.basicInfo || !importedData.financialPlan) {
          throw new Error("Invalid data format");
        }
        
        // Instead of directly using setBusinessInfo, we'll update the entire businessInfo object
        // through our context's updateBusinessInfo method
        Object.keys(importedData).forEach((key) => {
          updateBusinessInfo(key as keyof BusinessInformation, importedData[key as keyof BusinessInformation]);
        });
        
        toast.success("تم استيراد البيانات بنجاح");
      } catch (error) {
        console.error("Error importing business data:", error);
        toast.error("حدث خطأ أثناء استيراد الملف، تأكد من صحة التنسيق");
      }
    };
    
    reader.onerror = () => {
      toast.error("تعذر قراءة الملف");
    };
    
    reader.readAsText(file);
  }, [updateBusinessInfo]);
  
  return {
    handleExport,
    handleImport,
    fileInputRef
  };
};
