
import React from "react";
import { useOutletContext } from "react-router-dom";
import { BusinessInformation } from "@/types/business-info";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { KPISummaryCards } from "@/components/business-info/kpi/KPISummaryCards";
import { KPITabs } from "@/components/business-info/kpi/KPITabs";

type BusinessInfoContextType = {
  businessInfo: BusinessInformation;
  isLoading: boolean;
};

export default function BusinessInfoKPI() {
  const { businessInfo, isLoading } = useOutletContext<BusinessInfoContextType>();
  const { calculationResults, businessParams } = useBusinessContext();
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-2xl font-bold">مؤشرات الأداء الرئيسية</h1>
        <p className="text-muted-foreground">
          مراقبة المقاييس الرئيسية والأداء الشامل للنشاط التجاري
        </p>
      </div>

      {/* KPI Summary Cards */}
      <KPISummaryCards calculationResults={calculationResults} />
      
      {/* KPI Tabs and Visualizations */}
      <KPITabs 
        businessParams={businessParams} 
        calculationResults={calculationResults} 
      />
    </div>
  );
}
