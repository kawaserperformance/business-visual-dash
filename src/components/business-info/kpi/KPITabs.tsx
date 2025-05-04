
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { SalesTabContent } from "./tabs/SalesTabContent";
import { CostsTabContent } from "./tabs/CostsTabContent";
import { ProfitabilityTabContent } from "./tabs/ProfitabilityTabContent";
import { useKPIData } from "./hooks/useKPIData";

interface KPITabsProps {
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
}

export const KPITabs: React.FC<KPITabsProps> = ({ 
  businessParams, 
  calculationResults 
}) => {
  const [activeTab, setActiveTab] = useState("sales");
  const kpiData = useKPIData(businessParams, calculationResults);
  
  return (
    <Tabs defaultValue="sales" className="w-full" onValueChange={setActiveTab}>
      <div className="bg-muted p-1 rounded-lg mb-6">
        <TabsList className="grid grid-cols-3 w-full">
          <TabsTrigger value="sales" className="text-center">المبيعات والإيرادات</TabsTrigger>
          <TabsTrigger value="costs" className="text-center">التكاليف</TabsTrigger>
          <TabsTrigger value="profitability" className="text-center">الربحية</TabsTrigger>
        </TabsList>
      </div>
      
      <TabsContent value="sales" className="space-y-6">
        <SalesTabContent kpiData={kpiData} />
      </TabsContent>
      
      <TabsContent value="costs" className="space-y-6">
        <CostsTabContent kpiData={kpiData} />
      </TabsContent>
      
      <TabsContent value="profitability" className="space-y-6">
        <ProfitabilityTabContent kpiData={kpiData} calculationResults={calculationResults} />
      </TabsContent>
    </Tabs>
  );
};
