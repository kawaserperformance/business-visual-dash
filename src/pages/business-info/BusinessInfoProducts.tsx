
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { ProductsServicesForm } from "@/components/business-info/ProductsServicesForm";
import { BusinessInformation } from "@/types/business-info";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { notification } from "@/utils/notification";
import { ErrorBoundary } from "@/components/error/ErrorBoundary";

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
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Schedule auto-save whenever this component is mounted
  useEffect(() => {
    scheduleAutoSave();
  }, [scheduleAutoSave]);
  
  // Handler for updating product services with error handling
  const handleUpdateProductsServices = async (data: any) => {
    try {
      setIsUpdating(true);
      await updateBusinessInfo('productsServices', data);
      scheduleAutoSave();
    } catch (error) {
      console.error("Error updating products/services:", error);
      notification.error("حدث خطأ أثناء تحديث بيانات المنتجات والخدمات", {
        description: "يرجى المحاولة مرة أخرى أو التحقق من اتصال الإنترنت"
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleRefresh = async (): Promise<void> => {
    if (refreshData) {
      try {
        await refreshData();
      } catch (error) {
        console.error("Error refreshing data:", error);
        notification.error("فشل في تحديث البيانات", {
          description: "تعذر تحديث البيانات، يرجى المحاولة مرة أخرى لاحقًا."
        });
      }
    }
  };
  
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
              onClick={refreshData}>
              <RefreshCw className="ml-2 h-4 w-4" />
              إعادة تحميل البيانات
            </Button>
          )}
        </AlertDescription>
      </Alert>
    );
  }

  // تأكد من وجود كائن productsServices صحيح
  const productsServices = businessInfo.productsServices || {
    items: [],
    averageUnitCost: 0,
    averageSellingPrice: 0,
    averageProfitMargin: 0
  };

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
