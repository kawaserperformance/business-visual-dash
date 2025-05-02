
import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { 
  Tabs, TabsContent, TabsList, TabsTrigger 
} from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Building, 
  ShoppingBag, 
  Users, 
  LineChart, 
  BarChart2,
  Save,
  FileInput,
  FileOutput
} from "lucide-react";
import { BasicInfoForm } from "@/components/business-info/BasicInfoForm";
import { ProductsServicesForm } from "@/components/business-info/ProductsServicesForm";
import { MarketInfoForm } from "@/components/business-info/MarketInfoForm";
import { FinancialPlanForm } from "@/components/business-info/FinancialPlanForm";
import { MarketingStrategyForm } from "@/components/business-info/MarketingStrategyForm";
import { BusinessInfoSummary } from "@/components/business-info/BusinessInfoSummary";
import { toast } from "@/components/ui/sonner";
import { saveBusinessInfo, getBusinessInfo } from "@/services/businessInfoStorage";
import { BusinessInformation } from "@/types/business-info";

const BusinessInfo = () => {
  const [activeTab, setActiveTab] = useState("summary");
  const [businessInfo, setBusinessInfo] = useState<BusinessInformation | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const result = await getBusinessInfo();
      if (result.success && result.data) {
        setBusinessInfo(result.data);
      } else {
        // Initialize with default values if no data found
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
      }
      setIsLoading(false);
    };

    loadData();
  }, []);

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

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-xl">جاري تحميل البيانات...</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">مركز معلومات النشاط التجاري</h1>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <FileOutput className="ml-2 h-4 w-4" />
              تصدير البيانات
            </Button>
            <div className="relative">
              <input
                type="file"
                id="file-import"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
              <Button variant="outline" onClick={() => document.getElementById("file-import")?.click()}>
                <FileInput className="ml-2 h-4 w-4" />
                استيراد البيانات
              </Button>
            </div>
            <Button onClick={handleSave}>
              <Save className="ml-2 h-4 w-4" />
              حفظ البيانات
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="grid grid-cols-6 gap-2">
                <TabsTrigger value="summary">الملخص</TabsTrigger>
                <TabsTrigger value="basic-info">
                  <Building className="ml-2 h-4 w-4" />
                  معلومات أساسية
                </TabsTrigger>
                <TabsTrigger value="products-services">
                  <ShoppingBag className="ml-2 h-4 w-4" />
                  المنتجات والخدمات
                </TabsTrigger>
                <TabsTrigger value="market-info">
                  <Users className="ml-2 h-4 w-4" />
                  بيانات السوق
                </TabsTrigger>
                <TabsTrigger value="financial-plan">
                  <LineChart className="ml-2 h-4 w-4" />
                  التخطيط المالي
                </TabsTrigger>
                <TabsTrigger value="marketing-strategy">
                  <BarChart2 className="ml-2 h-4 w-4" />
                  استراتيجية التسويق
                </TabsTrigger>
              </TabsList>

              <TabsContent value="summary" className="space-y-4">
                {businessInfo && (
                  <BusinessInfoSummary businessInfo={businessInfo} />
                )}
              </TabsContent>

              <TabsContent value="basic-info">
                {businessInfo && (
                  <BasicInfoForm 
                    data={businessInfo.basicInfo} 
                    onUpdate={(data) => updateBusinessInfo('basicInfo', data)}
                  />
                )}
              </TabsContent>

              <TabsContent value="products-services">
                {businessInfo && (
                  <ProductsServicesForm 
                    data={businessInfo.productsServices} 
                    onUpdate={(data) => updateBusinessInfo('productsServices', data)}
                  />
                )}
              </TabsContent>

              <TabsContent value="market-info">
                {businessInfo && (
                  <MarketInfoForm 
                    data={businessInfo.marketInfo} 
                    onUpdate={(data) => updateBusinessInfo('marketInfo', data)}
                  />
                )}
              </TabsContent>

              <TabsContent value="financial-plan">
                {businessInfo && (
                  <FinancialPlanForm 
                    data={businessInfo.financialPlan} 
                    onUpdate={(data) => updateBusinessInfo('financialPlan', data)}
                  />
                )}
              </TabsContent>

              <TabsContent value="marketing-strategy">
                {businessInfo && (
                  <MarketingStrategyForm 
                    data={businessInfo.marketingStrategy} 
                    onUpdate={(data) => updateBusinessInfo('marketingStrategy', data)}
                  />
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BusinessInfo;
