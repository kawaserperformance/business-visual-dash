
import React from "react";
import { ShoppingBag } from "lucide-react";
import { ProductsServices } from "@/types/business-info";
import { formatCurrency } from "@/utils/formatting/formatters";

interface ProductsServicesSummaryProps {
  productsServices: ProductsServices;
}

export const ProductsServicesSummary: React.FC<ProductsServicesSummaryProps> = ({ productsServices }) => {
  // تحسين التحقق من وجود منتجات وخدمات قبل عرضها
  const hasItems = productsServices && 
    Array.isArray(productsServices.items) && 
    productsServices.items.length > 0;
  
  const itemsCount = hasItems ? productsServices.items.length : 0;
  
  // محتوى قسم المنتجات والخدمات
  const renderContent = () => {
    if (!productsServices || !hasItems) {
      return <p className="text-muted-foreground text-sm">لا توجد منتجات أو خدمات مضافة</p>;
    }
    
    return (
      <div className="space-y-2">
        <p className="text-sm">عدد المنتجات: <span className="font-semibold">{itemsCount}</span></p>
        <p className="text-sm">متوسط سعر البيع: <span className="font-semibold">
          {formatCurrency(productsServices.averageSellingPrice || 0)}
        </span></p>
        <p className="text-sm">متوسط هامش الربح: <span className="font-semibold">
          {(productsServices.averageProfitMargin || 0).toFixed(1)}%
        </span></p>
      </div>
    );
  };
  
  return (
    <>
      <ShoppingBag className="ml-2 h-5 w-5" />
      {renderContent()}
    </>
  );
};
