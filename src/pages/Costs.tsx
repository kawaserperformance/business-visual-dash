
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CostsHeader } from "@/components/dashboard/CostsHeader";
import { CostsInputView } from "@/components/dashboard/CostsInputView";
import { CostsReportView } from "@/components/dashboard/CostsReportView";
import { useCostsData } from "@/hooks/useCostsData";

export default function Costs() {
  const {
    saveLoading,
    businessParams,
    results,
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios,
    handleUpdateParams,
    handleSaveData
  } = useCostsData();

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6 pb-10">
        <CostsHeader 
          onSaveData={handleSaveData} 
          saveLoading={saveLoading} 
        />

        <Tabs defaultValue="input" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="input">إدخال البيانات</TabsTrigger>
            <TabsTrigger value="report">التقرير والتحليل</TabsTrigger>
          </TabsList>
          
          <TabsContent value="input">
            <CostsInputView 
              businessParams={businessParams}
              onUpdateParams={handleUpdateParams}
            />
          </TabsContent>
          
          <TabsContent value="report">
            <CostsReportView 
              businessParams={businessParams}
              costBreakdownData={costBreakdownData}
              marketingCostData={marketingCostData}
              sensitivityScenarios={sensitivityScenarios}
              results={results}
            />
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
