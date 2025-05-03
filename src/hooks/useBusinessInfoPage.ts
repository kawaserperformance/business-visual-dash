
import { useState, useEffect, useRef, useMemo } from "react";
import { BusinessInformation } from "@/types/business-info";
import { toast } from "sonner";
import { useBusinessContext } from "@/contexts/BusinessContext";

export const useBusinessInfoPage = () => {
  const [activeTab, setActiveTab] = useState("summary");
  const [lastSaveTime, setLastSaveTime] = useState<Date | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const { 
    businessInfo, 
    updateBusinessInfo, 
    saveAllData, 
    isLoading,
    refreshData,
    getDataRelationships,
    isOnline
  } = useBusinessContext();

  // تنظيف المؤقت عند إلغاء تحميل المكون
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  // تحميل بيانات النشاط التجاري عند فتح الصفحة
  useEffect(() => {
    if (!businessInfo && !isLoading) {
      refreshData();
    }
  }, [refreshData, businessInfo, isLoading]);

  // حساب نسبة إكمال البيانات
  const calculateCompletionPercentage = useMemo(() => {
    if (!businessInfo) return 0;
    
    // حقول ضرورية لكل قسم من البيانات
    const keyFields = {
      basicInfo: ['businessName', 'description', 'legalStructure', 'foundingDate'],
      productsServices: ['items', 'averageSellingPrice', 'averageProfitMargin'],
      marketInfo: ['targetMarket', 'marketSize', 'marketShare'],
      financialPlan: ['initialInvestment', 'monthlyOperatingCosts'],
      marketingStrategy: ['marketingBudget', 'advertisingCostPercentage', 'channels']
    };
    
    let totalFields = 0;
    let completedFields = 0;
    
    // حساب عدد الحقول المعبأة في كل قسم
    Object.entries(keyFields).forEach(([section, fields]) => {
      const sectionData = businessInfo[section as keyof BusinessInformation];
      if (!sectionData) return;
      
      fields.forEach(field => {
        totalFields++;
        const value = sectionData[field as keyof typeof sectionData];
        
        if (value !== undefined && value !== null) {
          // التحقق من المصفوفات
          if (Array.isArray(value)) {
            const arrayValue = value as unknown[];
            if (arrayValue.length > 0) {
              completedFields++;
            }
          } 
          // التحقق من النصوص
          else if (typeof value === 'string') {
            const stringValue = value as string;
            if (stringValue.trim() !== '') {
              completedFields++;
            }
          } 
          // التحقق من الأرقام
          else if (typeof value === 'number') {
            if (value > 0) {
              completedFields++;
            }
          }
          // التحقق من الكائنات
          else if (typeof value === 'object') {
            const objectValue = value as Record<string, unknown>;
            if (Object.keys(objectValue).length > 0) {
              completedFields++;
            }
          }
          // القيم البوليانية
          else if (typeof value === 'boolean') {
            completedFields++;
          }
        }
      });
    });
    
    return totalFields > 0 ? Math.round((completedFields / totalFields) * 100) : 0;
  }, [businessInfo]);

  // دالة الحفظ مع تأخير زمني لتجنب الحفظ المتكرر
  const handleSave = async () => {
    if (!businessInfo) return;
    
    // إلغاء أي مؤقت حفظ سابق
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }
    
    try {
      // عرض مؤشر بصري للحفظ قيد التنفيذ
      toast.loading("جاري حفظ البيانات...", {
        id: "saving-data",
        duration: 1000,
      });
      
      // تنفيذ عملية الحفظ
      await saveAllData();
      
      // تحديث وقت آخر عملية حفظ
      const now = new Date();
      setLastSaveTime(now);
      
      // إظهار رسالة نجاح بعد الانتهاء
      toast.success("تم حفظ بيانات النشاط التجاري بنجاح", {
        id: "saving-data",
        duration: 2000,
      });
    } catch (error) {
      const errorMessage = isOnline 
        ? "حدث خطأ أثناء حفظ البيانات على السيرفر" 
        : "تم الحفظ محليًا فقط بسبب عدم وجود اتصال بالإنترنت";
        
      toast.error(errorMessage, {
        id: "saving-data",
        duration: 3000,
      });
      
      // سجل الخطأ في وحدة التحكم للمطورين
      console.error("Error saving business data:", error);
    }
  };

  // تحسين دالة التصدير لتوفير اسم ملف أكثر وضوحًا
  const handleExport = () => {
    if (!businessInfo) {
      toast.error("لا توجد بيانات للتصدير");
      return;
    }
    
    try {
      // إضافة معلومات إضافية للملف المُصدّر
      const exportData = {
        ...businessInfo,
        _meta: {
          exportDate: new Date().toISOString(),
          version: "1.0"
        }
      };
      
      const dataStr = JSON.stringify(exportData, null, 2);
      const dataUri = `data:application/json;charset=utf-8,${encodeURIComponent(dataStr)}`;
      
      // إنشاء اسم ملف أكثر توضيحًا
      const businessName = businessInfo.basicInfo?.businessName || "business";
      const fileName = `${businessName.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
      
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
  };

  // تحسين دالة الاستيراد مع التحقق من صحة البيانات
  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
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
        
        // التحقق من صحة البيانات المستوردة
        if (!validateImportedData(importedData)) {
          toast.error("بيانات الملف غير صالحة أو غير مكتملة");
          return;
        }
        
        toast.loading("جاري استيراد البيانات...", { id: "importing-data" });
        
        // حذف البيانات الوصفية قبل الاستيراد إذا كانت موجودة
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
        
        // حفظ البيانات المستوردة بعد تأخير بسيط
        saveTimeoutRef.current = setTimeout(() => {
          handleSave();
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
  };

  // دالة جديدة للتحقق من صحة البيانات المستوردة
  const validateImportedData = (data: any): boolean => {
    // التحقق من وجود الأقسام الأساسية
    const requiredSections = [
      'basicInfo',
      'productsServices',
      'marketInfo',
      'financialPlan',
      'marketingStrategy'
    ];
    
    const missingSection = requiredSections.some(section => !data[section]);
    if (missingSection) return false;
    
    // التحقق من وجود حقول أساسية في قسم المعلومات الأساسية
    const basicInfoRequired = ['businessName', 'industry'];
    if (!basicInfoRequired.every(field => 
      data.basicInfo[field] !== undefined && 
      data.basicInfo[field] !== null)) {
      return false;
    }
    
    return true;
  };

  // الحصول على العلاقات بين البيانات
  const dataRelationships = useMemo(() => {
    return businessInfo ? getDataRelationships() : {};
  }, [businessInfo, getDataRelationships]);

  return {
    activeTab,
    setActiveTab,
    businessInfo,
    isLoading,
    handleSave,
    handleExport,
    handleImport,
    updateBusinessInfo,
    lastSaveTime,
    completionPercentage: calculateCompletionPercentage,
    dataRelationships,
    isOnline
  };
};

