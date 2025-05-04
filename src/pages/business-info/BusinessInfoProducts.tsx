
import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { ProductsServicesForm } from "@/components/business-info/ProductsServicesForm";
import { BusinessInformation } from "@/types/business-info";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { notification } from "@/utils/notification";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";
import { useFormErrorHandling } from "@/hooks/business/useFormErrorHandling";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
  scheduleAutoSave: () => void;
  isLoading?: boolean;
  refreshData?: () => Promise<void>;
}

export default function BusinessInfoProducts() {
  const { businessInfo, updateBusinessInfo, scheduleAutoSave, isLoading, refreshData } = useOutletContext<BusinessInfoContext>();
  const { handleOperation, isProcessing: isUpdating } = useFormErrorHandling();
  
  // Schedule auto-save whenever this component is mounted with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      scheduleAutoSave();
    }, 200); // تأخير طفيف لمنع التشغيل المتكرر
    
    return () => clearTimeout(timeoutId);
  }, [scheduleAutoSave]);
  
  // تخزين مؤقت لبيانات المنتجات لتحسين الأداء
  const productsServices = useMemo(() => {
    return businessInfo?.productsServices || {
      items: [],
      averageUnitCost: 0,
      averageSellingPrice: 0,
      averageProfitMargin: 0
    };
  }, [businessInfo?.productsServices]);
  
  // استخدام useCallback لمنع إعادة الإنشاء غير الضروري
  const handleUpdateProductsServices = useCallback(async (data: any) => {
    await handleOperation(
      async () => {
        await updateBusinessInfo('productsServices', data);
        scheduleAutoSave();
      },
      {
        actionName: 'تحديث بيانات المنتجات والخدمات',
        notificationId: 'update-products-services'
      }
    );
  }, [updateBusinessInfo, scheduleAutoSave, handleOperation]);

  const handleRefresh = useCallback(async (): Promise<void> => {
    if (refreshData) {
      await handleOperation(
        refreshData,
        {
          actionName: 'تحديث البيانات',
          notificationId: 'refresh-products-data'
        }
      );
    }
  }, [refreshData, handleOperation]);
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 mx-auto mb-4 animate-spin text-primary" />
          <p>جاري تحميل بيانات المنتجات والخدمات...</p>
        </div>
      </div>
    );
  }
  
  if (!businessInfo) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>خطأ في تحميل البيانات</AlertTitle>
        <AlertDescription className="mt-2">
          لم يتم العثور على بيانات النشاط التجاري. يرجى المحاولة مرة أخرى.
          {refreshData && (
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-2"
              onClick={handleRefresh}>
              <RefreshCw className="ml-2 h-4 w-4" />
              إعادة تحميل البيانات
            </Button>
          )}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">المنتجات والخدمات</h2>
      <p className="text-muted-foreground mb-6">
        أدخل معلومات المنتجات والخدمات التي يقدمها نشاطك التجاري. هذه البيانات تؤثر على تحليلات التكاليف والأرباح.
      </p>
      <ErrorBoundary onReset={handleRefresh}>
        <ProductsServicesForm 
          data={productsServices}
          onUpdate={handleUpdateProductsServices}
          onFieldChange={scheduleAutoSave}
        />
      </ErrorBoundary>
    </>
  );
}
