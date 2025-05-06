
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { useBreakEvenData } from "@/hooks/useBreakEvenData";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { toast } from "sonner";
import { BusinessLoadingSkeleton } from "@/components/business-info/layout/BusinessLoadingSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { BreakEvenEditMode } from "@/components/dashboard/break-even/BreakEvenEditMode";
import { BreakEvenViewMode } from "@/components/dashboard/break-even/BreakEvenViewMode";
import { InfoAlert } from "@/components/dashboard/break-even/InfoAlert";
import { BreakEvenHeader } from "@/components/dashboard/BreakEvenHeader";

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
    isProcessing,
    toggleEditMode,
    saveChanges,
    validationErrors
  } = useBreakEvenData();
  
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
      <DashboardLayout heading="تحليل نقطة التعادل">
        <BusinessLoadingSkeleton type="summary" />
      </DashboardLayout>
    );
  }
  
  // استخراج اسم النشاط التجاري من بيانات المشروع
  const businessName = businessInfo?.basicInfo?.businessName || "نشاطك التجاري";
  const heading = `تحليل نقطة التعادل: ${businessName}`;
  
  return (
    <DashboardLayout heading={heading}>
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
              validationErrors={validationErrors}
              isProcessing={isProcessing}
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
