
import React from "react";
import { ShoppingBag } from "lucide-react";
import { ProductsServices } from "@/types/business-info";
import { formatCurrency } from "@/utils/calculationUtils";

interface ProductsServicesSummaryProps {
  productsServices: ProductsServices;
}

export const ProductsServicesSummary: React.FC<ProductsServicesSummaryProps> = ({ productsServices }) => {
  // Content for products and services section
  const renderContent = () => {
    if (Array.isArray(productsServices.items) && productsServices.items.length > 0) {
      return (
        <div className="space-y-2">
          <p className="text-sm">عدد المنتجات: <span className="font-semibold">{productsServices.items.length}</span></p>
          <p className="text-sm">متوسط سعر البيع: <span className="font-semibold">{formatCurrency(productsServices.averageSellingPrice)}</span></p>
          <p className="text-sm">متوسط هامش الربح: <span className="font-semibold">{productsServices.averageProfitMargin.toFixed(2)}%</span></p>
        </div>
      );
    }
    
    return <p className="text-muted-foreground text-sm">لا توجد منتجات أو خدمات مضافة</p>;
  };
  
  return (
    <>
      <ShoppingBag className="ml-2 h-5 w-5" />
      {renderContent()}
    </>
  );
};
