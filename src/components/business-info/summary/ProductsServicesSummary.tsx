
import React from "react";
import { ShoppingBag } from "lucide-react";
import { ProductsServices } from "@/types/business-info";
import { formatCurrency } from "@/utils/formatting/formatters";

interface ProductsServicesSummaryProps {
  productsServices: ProductsServices;
}

export const ProductsServicesSummary: React.FC<ProductsServicesSummaryProps> = ({ productsServices }) => {
  // تحسين التحقق من وجود منتجات وخدمات قبل عرضها
  const products = productsServices.products || [];
  const services = productsServices.services || [];
  const items = productsServices.items || [];
  
  // Use items if available, otherwise fall back to combined products and services
  const allItems = items.length > 0 ? items : [...products, ...services];
  const itemsCount = allItems.length;
  
  // محتوى قسم المنتجات والخدمات
  const renderContent = () => {
    if (!productsServices || itemsCount === 0) {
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
