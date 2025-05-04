
import React, { useEffect, useState, Suspense, lazy } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Save, X, FileDown, FileUp, Search, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { useResponsive } from "@/hooks/use-responsive";
import { ChartSkeleton } from "@/components/ui/lazy-load";
import { useBusinessSearch } from "@/hooks/useBusinessSearch";

// Lazy load all form components
const BasicInfoForm = lazy(() => import("@/components/business-info/BasicInfoForm").then(module => ({ default: module.BasicInfoForm })));
const ProductsServicesForm = lazy(() => import("@/components/business-info/ProductsServicesForm").then(module => ({ default: module.ProductsServicesForm })));
const MarketInfoForm = lazy(() => import("@/components/business-info/MarketInfoForm").then(module => ({ default: module.MarketInfoForm })));
const FinancialPlanForm = lazy(() => import("@/components/business-info/FinancialPlanForm").then(module => ({ default: module.FinancialPlanForm })));
const MarketingStrategyForm = lazy(() => import("@/components/business-info/MarketingStrategyForm").then(module => ({ default: module.MarketingStrategyForm })));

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
  
  // Fix: Pass only the single argument to useBusinessSearch
  const searchResults = useBusinessSearch(searchTerm);
  const [autoSaveEnabled] = useState(true);

  useEffect(() => {
    // Refresh data when the component mounts if needed
    if (!businessInfo && !isLoading) {
      refreshData();
    }
  }, [businessInfo, refreshData, isLoading]);

  // Auto-save functionality with debounce
  useEffect(() => {
    let autoSaveTimeout: NodeJS.Timeout;
    
    if (autoSaveEnabled && hasPendingChanges && !isSaving) {
      autoSaveTimeout = setTimeout(() => {
        handleSave(true);
      }, 30000); // Auto-save after 30 seconds of inactivity
    }
    
    return () => {
      if (autoSaveTimeout) {
        clearTimeout(autoSaveTimeout);
      }
    };
  }, [hasPendingChanges, autoSaveEnabled, isSaving]);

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
          
          // Very basic validation to ensure we have the expected structure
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

  // Fix: Safely check if searchResults is an object with keys for proper type handling
  const hasSearchResults = searchResults && 
    typeof searchResults === 'object' && 
    Object.keys(searchResults).length > 0;

  return (
    <div dir="rtl" className="container mx-auto py-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">تعديل بيانات النشاط التجاري</h1>
          <p className="text-muted-foreground mt-1">
            يمكنك تعديل جميع بيانات النشاط الخاص بك من هنا
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {hasPendingChanges && (
            <span className="text-amber-500 text-sm">• تم إجراء تغييرات غير محفوظة</span>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleReturn}
          >
            العودة إلى الملخص
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isLoading}
          >
            <RefreshCw size={16} className="ml-1" />
            تحديث
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={isLoading}
          >
            <FileDown size={16} className="ml-1" />
            تصدير
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleImport}
            disabled={isLoading}
          >
            <FileUp size={16} className="ml-1" />
            استيراد
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => handleSave()}
            disabled={isLoading || isSaving || !hasPendingChanges}
          >
            <Save size={16} className="ml-1" />
            حفظ التغييرات
          </Button>
        </div>
      </div>

      {searchTerm.length > 0 && hasSearchResults && (
        <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-md">
          <h3 className="font-medium mb-2">نتائج البحث:</h3>
          {/* Fix: Type-safe check for object keys and rendering search results */}
          {searchResults && typeof searchResults === 'object' && 
            Object.keys(searchResults).map(section => {
              const sectionResults = searchResults[section];
              return Array.isArray(sectionResults) && sectionResults.length > 0 ? (
                <div key={section} className="mb-2">
                  <p className="text-sm font-medium">{getArabicSectionName(section)}:</p>
                  <ul className="text-sm list-disc list-inside">
                    {sectionResults.map((item: string) => (
                      <li key={item} className="text-muted-foreground">{getArabicItemName(item)}</li>
                    ))}
                  </ul>
                </div>
              ) : null;
            })}
        </div>
      )}

      <div className="mb-4 relative">
        <Search className="absolute top-3 right-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="ابحث في بيانات النشاط..."
          className="pl-10 pr-3 w-full sm:w-1/2 lg:w-1/3 text-right"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <Card className="bg-white dark:bg-card p-6 border border-border/50 shadow-sm">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full" dir="rtl">
          <TabsList className="grid grid-cols-2 md:grid-cols-5 mb-6">
            <TabsTrigger value="basic-info">المعلومات الأساسية</TabsTrigger>
            <TabsTrigger value="products-services">المنتجات والخدمات</TabsTrigger>
            <TabsTrigger value="market-info">بيانات السوق</TabsTrigger>
            <TabsTrigger value="financial-plan">التخطيط المالي</TabsTrigger>
            <TabsTrigger value="marketing-strategy">استراتيجية التسويق</TabsTrigger>
          </TabsList>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TabsContent value="basic-info" className="p-1 focus-visible:outline-none focus-visible:ring-0">
                <Suspense fallback={<ChartSkeleton height="450px" />}>
                  <BasicInfoForm
                    data={businessInfo.basicInfo}
                    onUpdate={(data) => updateBusinessInfo('basicInfo', data)}
                  />
                </Suspense>
              </TabsContent>
              
              <TabsContent value="products-services" className="p-1 focus-visible:outline-none focus-visible:ring-0">
                <Suspense fallback={<ChartSkeleton height="450px" />}>
                  <ProductsServicesForm
                    data={businessInfo.productsServices}
                    onUpdate={(data) => updateBusinessInfo('productsServices', data)}
                  />
                </Suspense>
              </TabsContent>
              
              <TabsContent value="market-info" className="p-1 focus-visible:outline-none focus-visible:ring-0">
                <Suspense fallback={<ChartSkeleton height="450px" />}>
                  <MarketInfoForm
                    data={businessInfo.marketInfo}
                    onUpdate={(data) => updateBusinessInfo('marketInfo', data)}
                  />
                </Suspense>
              </TabsContent>
              
              <TabsContent value="financial-plan" className="p-1 focus-visible:outline-none focus-visible:ring-0">
                <Suspense fallback={<ChartSkeleton height="450px" />}>
                  <FinancialPlanForm
                    data={businessInfo.financialPlan}
                    onUpdate={(data) => updateBusinessInfo('financialPlan', data)}
                  />
                </Suspense>
              </TabsContent>
              
              <TabsContent value="marketing-strategy" className="p-1 focus-visible:outline-none focus-visible:ring-0">
                <Suspense fallback={<ChartSkeleton height="450px" />}>
                  <MarketingStrategyForm
                    data={businessInfo.marketingStrategy}
                    onUpdate={(data) => updateBusinessInfo('marketingStrategy', data)}
                  />
                </Suspense>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </Card>
      
      <div className="flex justify-end gap-2 mt-4">
        {hasPendingChanges && (
          <>
            <Button 
              variant="outline" 
              onClick={handleRefresh} 
              className="gap-1"
            >
              <X size={18} /> إلغاء التغييرات
            </Button>
            <Button 
              onClick={() => handleSave()} 
              className="gap-1 bg-primary hover:bg-primary/90"
              disabled={isSaving}
            >
              <Save size={18} /> حفظ التغييرات
            </Button>
          </>
        )}
      </div>
      
      {lastSyncedAt && (
        <p className="text-xs text-muted-foreground text-center mt-4">
          آخر مزامنة: {new Date(lastSyncedAt).toLocaleString('ar-SA')}
        </p>
      )}
    </div>
  );
}

// Helper functions for search results display
function getArabicSectionName(section: string): string {
  const sectionNames: Record<string, string> = {
    basicInfo: "المعلومات الأساسية",
    productsServices: "المنتجات والخدمات",
    marketInfo: "بيانات السوق",
    financialPlan: "التخطيط المالي",
    marketingStrategy: "استراتيجية التسويق"
  };
  return sectionNames[section] || section;
}

function getArabicItemName(item: string): string {
  const itemNames: Record<string, string> = {
    basicInfo: "معلومات أساسية",
    products: "منتجات",
    competitors: "منافسون",
    marketInfo: "بيانات السوق"
  };
  return itemNames[item] || item;
}
