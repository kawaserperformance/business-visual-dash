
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
      
      // Add timestamp to filename for better organization
      const date = new Date();
      const timestamp = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
      const businessName = businessInfo.basicInfo?.businessName 
        ? `_${businessInfo.basicInfo.businessName.replace(/\s+/g, '_')}` 
        : '';
        
      exportLink.setAttribute("download", `business_data${businessName}_${timestamp}.json`);
      document.body.appendChild(exportLink);
      
      exportLink.click();
      document.body.removeChild(exportLink);
      
      toast.success("تم تصدير البيانات بنجاح", {
        description: "تم حفظ ملف البيانات على جهازك"
      });
    } catch (error) {
      console.error("Error exporting business data:", error);
      toast.error("حدث خطأ أثناء تصدير البيانات", {
        description: "يرجى المحاولة مرة أخرى لاحقاً"
      });
    }
  }, [businessInfo]);

  // Import business data from JSON file with enhanced validation and feedback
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
        
        // Enhanced validation of imported data
        const validateData = () => {
          if (!importedData) return "البيانات المستوردة غير صالحة";
          if (!importedData.basicInfo) return "لا توجد معلومات أساسية في الملف";
          if (!importedData.financialPlan) return "لا توجد خطة مالية في الملف";
          if (!importedData.productsServices) return "لا توجد بيانات منتجات/خدمات في الملف";
          if (!importedData.marketingStrategy) return "لا توجد استراتيجية تسويق في الملف";
          return null;
        };
        
        const validationError = validateData();
        if (validationError) {
          toast.error("الملف المستورد غير صالح", { 
            description: validationError
          });
          return;
        }
        
        // Show confirmation toast with business name
        const businessName = importedData.basicInfo.businessName || "غير معروف";
        toast.success(`تم استيراد بيانات لنشاط "${businessName}" بنجاح`, {
          description: "تم تحديث جميع بيانات النشاط التجاري"
        });
        
        // Update each section of the business info
        Object.keys(importedData).forEach((key) => {
          updateBusinessInfo(key as keyof BusinessInformation, importedData[key as keyof BusinessInformation]);
        });
      } catch (error) {
        console.error("Error importing business data:", error);
        toast.error("حدث خطأ أثناء استيراد الملف", { 
          description: "تأكد من صحة تنسيق الملف وسلامة البيانات"
        });
      } finally {
        // Reset the file input to allow selecting the same file again
        if (event.target) event.target.value = '';
      }
    };
    
    reader.onerror = () => {
      toast.error("تعذر قراءة الملف", {
        description: "يرجى التحقق من الملف وصلاحياته"
      });
    };
    
    reader.readAsText(file);
  }, [updateBusinessInfo]);
  
  return {
    handleExport,
    handleImport,
    fileInputRef
  };
};
