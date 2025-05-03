
import React, { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { ProductsServicesForm } from "@/components/business-info/ProductsServicesForm";
import { BusinessInformation } from "@/types/business-info";

interface BusinessInfoContext {
  updateBusinessInfo: (field: keyof BusinessInformation, data: any) => Promise<void>;
  completionData: {
    totalPercentage: number;
    sections: Record<string, number>;
  };
  businessInfo: BusinessInformation | null;
  scheduleAutoSave: () => void;
}

export default function BusinessInfoProducts() {
  const { businessInfo, updateBusinessInfo, scheduleAutoSave } = useOutletContext<BusinessInfoContext>();
  
  // Schedule auto-save whenever this component is mounted
  useEffect(() => {
    scheduleAutoSave();
  }, [scheduleAutoSave]);
  
  if (!businessInfo) {
    return <div>جاري تحميل البيانات...</div>;
  }

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">المنتجات والخدمات</h2>
      <p className="text-muted-foreground mb-6">
        أدخل معلومات المنتجات والخدمات التي يقدمها نشاطك التجاري. هذه البيانات تؤثر على تحليلات التكاليف والأرباح.
      </p>
      <ProductsServicesForm 
        productsServices={businessInfo.productsServices}
        updateProductsServices={(data) => updateBusinessInfo('productsServices', data)}
        onFieldChange={scheduleAutoSave}
      />
    </>
  );
}
