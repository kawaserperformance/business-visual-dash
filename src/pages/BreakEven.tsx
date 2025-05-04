
import React from "react";
import { BreakEvenHeader } from "@/components/dashboard/BreakEvenHeader";
import { Link } from "react-router-dom";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { useBreakEvenCalculation } from "@/hooks/useBreakEvenCalculation";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { InfoIcon, Loader, Edit, Save, X } from "lucide-react";
import { toast } from "sonner";
import { LazyChart } from "@/components/charts/LazyChart";
import { BusinessLoadingSkeleton } from "@/components/business-info/layout/BusinessLoadingSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CostsInputView } from "@/components/dashboard/CostsInputView";

// مكون مُحسّن لعرض حالة التحميل للمخططات
const ChartSkeleton = ({ height = "300px", title = "" }: { height?: string; title?: string }) => (
  <div className="animate-pulse space-y-2 w-full">
    {title && (
      <div className="h-6 bg-muted/50 rounded-md w-1/3"></div>
    )}
    <div 
      className="w-full rounded-lg bg-muted/30 flex items-center justify-center" 
      style={{ height }}
    >
      <div className="text-center">
        <Loader className="h-8 w-8 mx-auto mb-2 animate-spin text-muted-foreground/60" />
        <p className="text-sm text-muted-foreground">جاري تحميل البيانات...</p>
      </div>
    </div>
  </div>
);

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
};

export default function BreakEven() {
  const { businessInfo } = useBusinessContext();
  const { 
    businessParams, 
    results, 
    breakEvenChartData, 
    isUsingStoredData,
    refreshCalculations,
    isLoading,
    isEditMode,
    toggleEditMode,
    saveChanges
  } = useBreakEvenCalculation();
  
  // وظيفة مُحسَّنة لتصدير البيانات
  const handleExportPDF = () => {
    toast.info("قريباً", {
      description: "سيتم إضافة ميزة تصدير التقرير كملف PDF في التحديثات القادمة."
    });
  };
  
  // معالج تحديث البيانات
  const handleRefresh = () => {
    toast.info("جاري تحديث البيانات", { id: "refresh-data" });
    refreshCalculations();
  };
  
  // معالج حفظ التغييرات
  const handleSaveChanges = () => {
    saveChanges(businessParams);
  };
  
  // معالج إلغاء التعديل
  const handleCancelEdit = () => {
    toggleEditMode();
    toast.info("تم إلغاء التعديل", { 
      description: "تم إلغاء التغييرات ولم يتم حفظها" 
    });
  };
  
  // إظهار حالة التحميل الكاملة للصفحة عند تحميل البيانات لأول مرة
  if (isLoading) {
    return <BusinessLoadingSkeleton type="summary" />;
  }
  
  return (
    <motion.div 
      dir="rtl" 
      className="space-y-6 pb-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <BreakEvenHeader 
        onExportPDF={handleExportPDF} 
        isUsingStoredData={isUsingStoredData}
        businessInfo={businessInfo}
        isEditMode={isEditMode}
        onToggleEditMode={toggleEditMode}
        onSaveChanges={handleSaveChanges}
        onCancelEdit={handleCancelEdit}
      />
      
      {!isEditMode && (
        <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="flex gap-3 items-start">
            <InfoIcon className="text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-custom-navy dark:text-blue-300">صفحة تقارير وتحليل</h3>
              <p className="text-muted-foreground text-sm">
                هذه الصفحة تعرض تقارير وتحليلات نقطة التعادل. يمكنك الضغط على زر "تعديل" لتغيير البيانات مباشرة، أو الانتقال إلى{" "}
                <Link to="/business-info" className="font-semibold underline underline-offset-2 text-primary hover:text-primary/80 transition-colors">
                  صفحة بيانات النشاط
                </Link> لتعديل تفاصيل أكثر.
              </p>
            </div>
          </div>
        </div>
      )}
      
      <AnimatePresence mode="wait">
        {isEditMode ? (
          <motion.div
            key="edit-mode"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass-card p-5 rounded-lg border border-primary/20 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-custom-navy dark:text-white mb-4">تعديل بيانات نقطة التعادل</h2>
            <CostsInputView 
              businessParams={businessParams} 
              onUpdateParams={saveChanges} 
            />
            
            <div className="flex justify-end gap-2 mt-6">
              <Button 
                variant="outline" 
                onClick={handleCancelEdit} 
                className="gap-1"
              >
                <X size={18} /> إلغاء
              </Button>
              <Button 
                onClick={handleSaveChanges} 
                className="gap-1 bg-primary hover:bg-primary/90"
              >
                <Save size={18} /> حفظ التغييرات
              </Button>
            </div>
          </motion.div>
        ) : (
          <ErrorBoundary onReset={handleRefresh}>
            <motion.div 
              key="view-mode"
              className="grid grid-cols-1 gap-4 sm:gap-6"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {/* مخطط نقطة التعادل الرئيسي - يحتل عرض الشاشة كاملاً */}
              <motion.div variants={item}>
                <LazyChart
                  componentPath="BreakEvenChart"
                  props={{
                    data: breakEvenChartData,
                    breakEvenPoint: results.breakEvenUnits,
                    results: results,
                    isUsingStoredData: isUsingStoredData
                  }}
                  height="400px"
                  fallback={<ChartSkeleton height="400px" title="تحليل نقطة التعادل" />}
                  className="glass-card hover:shadow-brand transition-all duration-300"
                />
              </motion.div>
              
              {/* تحليل الربح المستهدف - يحتل عرض الشاشة كاملاً */}
              <motion.div variants={item}>
                <LazyChart
                  componentPath="target-profit/TargetProfitAnalysis"
                  props={{
                    businessParams: businessParams,
                    results: results,
                    updateBusinessParams: isEditMode ? saveChanges : null,
                    readOnly: !isEditMode,
                    isUsingStoredData: isUsingStoredData
                  }}
                  height="auto"
                  fallback={<ChartSkeleton height="300px" title="تحليل الربح المستهدف" />}
                  className="glass-card hover:shadow-brand transition-all duration-300"
                />
              </motion.div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                {/* التوصيات - يأخذ 2/3 من العرض في الشاشات المتوسطة والكبيرة */}
                <motion.div variants={item} className="md:col-span-2">
                  <LazyChart
                    componentPath="RecommendationsCard"
                    props={{
                      businessParams: businessParams,
                      results: results,
                      businessInfo: businessInfo,
                      isUsingStoredData: isUsingStoredData
                    }}
                    height="250px"
                    fallback={<ChartSkeleton height="250px" title="التوصيات" />}
                    className="glass-card hover:shadow-brand transition-all duration-300"
                  />
                </motion.div>
                
                {/* مخطط الربحية - يأخذ 1/3 من العرض في الشاشات المتوسطة والكبيرة */}
                <motion.div variants={item}>
                  <LazyChart
                    componentPath="ProfitabilityChart"
                    props={{
                      revenue: results.totalMonthlySales,
                      costs: results.totalMonthlyCost,
                      profit: results.monthlyProfit,
                      isUsingStoredData: isUsingStoredData
                    }}
                    height="250px"
                    fallback={<ChartSkeleton height="250px" title="الربحية" />}
                    className="glass-card hover:shadow-brand transition-all duration-300"
                  />
                </motion.div>
              </div>
              
              {/* مخطط توزيع التكاليف - يحتل عرض الشاشة كاملاً */}
              <motion.div variants={item}>
                <LazyChart
                  componentPath="CostBreakdownChart"
                  props={{
                    data: [
                      { name: "تكاليف ثابتة", value: businessParams.monthlyFixedCost, color: "#3b82f6" },
                      { name: "تكاليف متغيرة", value: results.monthlyVariableCost, color: "#10b981" },
                      { name: "تكاليف التسويق", value: results.totalMarketingCost, color: "#8b5cf6" }
                    ],
                    isUsingStoredData: isUsingStoredData
                  }}
                  height="300px"
                  fallback={<ChartSkeleton height="300px" title="تحليل التكاليف" />}
                  className="glass-card hover:shadow-brand transition-all duration-300"
                />
              </motion.div>
              
              {/* مخططات اتجاهات التكاليف - يحتل عرض الشاشة كاملاً */}
              <motion.div variants={item}>
                <LazyChart
                  componentPath="CostTrendsChart"
                  props={{
                    businessParams: businessParams,
                    results: results,
                    businessInfo: businessInfo,
                    isUsingStoredData: isUsingStoredData
                  }}
                  height="300px"
                  fallback={<ChartSkeleton height="300px" title="اتجاهات التكاليف" />}
                  className="glass-card hover:shadow-brand transition-all duration-300"
                />
              </motion.div>
            </motion.div>
          </ErrorBoundary>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
