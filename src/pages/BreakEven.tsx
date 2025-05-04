
import React from "react";
import { BreakEvenHeader } from "@/components/dashboard/BreakEvenHeader";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { useBreakEvenCalculation } from "@/hooks/useBreakEvenCalculation";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { toast } from "sonner";
import { BusinessLoadingSkeleton } from "@/components/business-info/layout/BusinessLoadingSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { BreakEvenEditMode } from "@/components/dashboard/break-even/BreakEvenEditMode";
import { BreakEvenViewMode } from "@/components/dashboard/break-even/BreakEvenViewMode";
import { InfoAlert } from "@/components/dashboard/break-even/InfoAlert";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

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
  const handleSaveChanges = (params) => {
    saveChanges(params);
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
    return (
      <DashboardLayout heading="تحليل نقطة التعادل" subheading="حساب نقطة التعادل وتحليل الربحية">
        <BusinessLoadingSkeleton type="summary" />
      </DashboardLayout>
    );
  }
  
  return (
    <DashboardLayout
      heading="تحليل نقطة التعادل"
      subheading={businessInfo?.basicInfo?.businessName 
        ? `تحليل نقطة التعادل لـ ${businessInfo.basicInfo.businessName}` 
        : "حساب نقطة التعادل وتحليل الربحية"}
    >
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
          onSaveChanges={() => handleSaveChanges(businessParams)}
          onCancelEdit={handleCancelEdit}
        />
        
        {!isEditMode && <InfoAlert />}
        
        <AnimatePresence mode="wait">
          {isEditMode ? (
            <BreakEvenEditMode
              businessParams={businessParams}
              onSave={handleSaveChanges}
              onCancel={handleCancelEdit}
            />
          ) : (
            <ErrorBoundary onReset={handleRefresh}>
              <BreakEvenViewMode
                businessParams={businessParams}
                results={results}
                breakEvenChartData={breakEvenChartData}
                isUsingStoredData={isUsingStoredData}
                businessInfo={businessInfo}
                handleRefresh={handleRefresh}
              />
            </ErrorBoundary>
          )}
        </AnimatePresence>
      </motion.div>
    </DashboardLayout>
  );
}
