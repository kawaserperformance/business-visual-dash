
import { useState, useEffect } from "react";
import { BusinessInformation } from "@/types/business-info";
import { getBusinessInfo, saveBusinessInfo } from "@/services/businessInfoStorage";
import { toast } from "sonner";

export const useBusinessInfoPage = () => {
  const [activeTab, setActiveTab] = useState("summary");
  const [businessInfo, setBusinessInfo] = useState<BusinessInformation | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load business info on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const result = await getBusinessInfo();
    if (result.success && result.data) {
      setBusinessInfo(result.data);
    } else {
      // Initialize with default values if no data found
      initializeDefaultBusinessInfo();
    }
    setIsLoading(false);
  };

  const initializeDefaultBusinessInfo = () => {
    setBusinessInfo({
      basicInfo: {
        businessName: "",
        industry: "",
        description: "",
        foundedDate: "",
        employeesCount: 0,
        location: "",
        contactInfo: {
          email: "",
          phone: "",
          website: "",
          address: ""
        }
      },
      productsServices: {
        items: [],
        averageUnitCost: 0,
        averageSellingPrice: 0,
        averageProfitMargin: 0
      },
      marketInfo: {
        targetMarket: "",
        marketSize: 0,
        competitors: [],
        marketShare: 0,
        marketGrowthRate: 0,
        targetAudience: ""
      },
      financialPlan: {
        monthlyFixedCost: 0,
        monthlyVariableCostMargin: 0,
        expectedMonthlyUnits: 0,
        expectedRevenueGrowth: 0,
        initialInvestment: 0,
        breakEvenTimeframe: 0
      },
      marketingStrategy: {
        channels: [],
        marketingBudget: 0,
        advertisingCostPercentage: 0,
        contentProductionCost: 0,
        influencerMarketingCost: 0,
        marketingTeamCost: 0
      }
    });
  };

  const handleSave = async () => {
    if (!businessInfo) return;
    
    const result = await saveBusinessInfo(businessInfo);
    if (result.success) {
      toast.success("تم حفظ بيانات النشاط التجاري بنجاح");
    } else {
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
        setBusinessInfo(importedData);
        toast.success("تم استيراد البيانات بنجاح");
      } catch (error) {
        toast.error("حدث خطأ أثناء قراءة الملف");
      }
    };
    reader.readAsText(file);
  };

  const updateBusinessInfo = (section: keyof BusinessInformation, data: any) => {
    if (!businessInfo) return;
    
    setBusinessInfo({
      ...businessInfo,
      [section]: {
        ...businessInfo[section],
        ...data
      }
    });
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
