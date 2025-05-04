import React, { useEffect, useState, useCallback, useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { ProductsServicesForm } from "@/components/business-info/ProductsServicesForm";
import { BusinessInformation, ProductsServices } from "@/types/business-info";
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
  
  // For user feedback during saving operations
  const [isSaving, setIsSaving] = useState(false);
  
  // Schedule auto-save whenever this component is mounted with debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      scheduleAutoSave();
    }, 200);
    
    return () => clearTimeout(timeoutId);
  }, [scheduleAutoSave]);
  
  // Prepare product services data
  const productsServices = useMemo<ProductsServices>(() => {
    if (!businessInfo?.productsServices) {
      return {
        products: [],
        services: [],
        items: [],
        averageUnitCost: 0,
        averageSellingPrice: 0,
        averageProfitMargin: 0
      };
    }
    
    const ps = businessInfo.productsServices;
    
    // Ensure we have all the required fields
    return {
      products: ps.products || [],
      services: ps.services || [],
      items: ps.items || [...(ps.products || []), ...(ps.services || [])],
      averageUnitCost: ps.averageUnitCost || 0,
      averageSellingPrice: ps.averageSellingPrice || 0,
      averageProfitMargin: ps.averageProfitMargin || 0
    };
  }, [businessInfo?.productsServices]);
  
  // استخدام useCallback لمنع إعادة الإنشاء غير الضروري
  const handleUpdateProductsServices = useCallback(async (data: Partial<ProductsServices>) => {
    setIsSaving(true);
    await handleOperation(
      async () => {
        await updateBusinessInfo('productsServices', {
          ...productsServices,
          ...data
        });
        scheduleAutoSave();
        notification.success("تم تحديث المنتجات والخدمات", {
          description: "تم حفظ التغييرات بنجاح"
        });
      },
      {
        actionName: 'تحديث بيانات المنتجات والخدمات',
        notificationId: 'update-products-services'
      }
    );
    setIsSaving(false);
  }, [updateBusinessInfo, scheduleAutoSave, handleOperation, productsServices]);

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
        أدخل معلومات المنتجات والخدمات التي يقدمها نشاطك التجاري. يمكنك تعديل هذه البيانات في أي وقت.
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
