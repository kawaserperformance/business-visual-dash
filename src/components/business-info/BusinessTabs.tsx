
import React from "react";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";

interface BusinessTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
}

export const BusinessTabs = ({ activeTab, onTabChange }: BusinessTabsProps) => {
  return (
    <TabsList className="grid grid-cols-2 md:grid-cols-5 mb-6">
      <TabsTrigger
        value="basic-info"
        onClick={() => onTabChange("basic-info")}
        className={activeTab === "basic-info" ? "active" : ""}
      >
        المعلومات الأساسية
      </TabsTrigger>
      <TabsTrigger
        value="products-services"
        onClick={() => onTabChange("products-services")}
        className={activeTab === "products-services" ? "active" : ""}
      >
        المنتجات والخدمات
      </TabsTrigger>
      <TabsTrigger
        value="market-info"
        onClick={() => onTabChange("market-info")}
        className={activeTab === "market-info" ? "active" : ""}
      >
        بيانات السوق
      </TabsTrigger>
      <TabsTrigger
        value="financial-plan"
        onClick={() => onTabChange("financial-plan")}
        className={activeTab === "financial-plan" ? "active" : ""}
      >
        التخطيط المالي
      </TabsTrigger>
      <TabsTrigger
        value="marketing-strategy"
        onClick={() => onTabChange("marketing-strategy")}
        className={activeTab === "marketing-strategy" ? "active" : ""}
      >
        استراتيجية التسويق
      </TabsTrigger>
    </TabsList>
  );
};
