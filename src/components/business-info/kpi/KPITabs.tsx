
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3, LineChart } from "lucide-react";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { SalesTabContent } from "./tabs/SalesTabContent";
import { CostsTabContent } from "./tabs/CostsTabContent";
import { ProfitabilityTabContent } from "./tabs/ProfitabilityTabContent";
import { useKPIData } from "./hooks/useKPIData";

interface KPITabsProps {
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
}

export const KPITabs: React.FC<KPITabsProps> = ({ businessParams, calculationResults }) => {
  const {
    salesTrendData,
    costBreakdownData,
    breakEvenProgress,
    breakEvenUnits,
    profitMargin,
  } = useKPIData(businessParams, calculationResults);

  return (
    <Tabs defaultValue="sales" className="w-full">
      <TabsList className="w-full bg-card mb-6">
        <TabsTrigger value="sales" className="flex-1">المبيعات</TabsTrigger>
        <TabsTrigger value="costs" className="flex-1">التكاليف</TabsTrigger>
        <TabsTrigger value="profitability" className="flex-1">الربحية</TabsTrigger>
      </TabsList>
      
      {/* Sales Tab Content */}
      <TabsContent value="sales" className="mt-0">
        <SalesTabContent 
          salesTrendData={salesTrendData}
          businessParams={businessParams}
          breakEvenProgress={breakEvenProgress}
          breakEvenUnits={breakEvenUnits}
        />
      </TabsContent>
      
      {/* Costs Tab Content */}
      <TabsContent value="costs" className="mt-0">
        <CostsTabContent 
          costBreakdownData={costBreakdownData}
          businessParams={businessParams}
          calculationResults={calculationResults}
        />
      </TabsContent>
      
      {/* Profitability Tab Content */}
      <TabsContent value="profitability" className="mt-0">
        <ProfitabilityTabContent 
          salesTrendData={salesTrendData}
          profitMargin={profitMargin}
          calculationResults={calculationResults}
        />
      </TabsContent>
    </Tabs>
  );
};
