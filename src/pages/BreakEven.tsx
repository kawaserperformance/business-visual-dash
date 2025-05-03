
import React, { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { BreakEvenChart } from "@/components/dashboard/BreakEvenChart";
import { InputForm } from "@/components/dashboard/InputForm";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { ProfitabilityChart } from "@/components/dashboard/ProfitabilityChart";
import { CostTrendsChart } from "@/components/dashboard/CostTrendsChart";
import { 
  generateBreakEvenChartData, 
  generateCostBreakdownData
} from "@/utils/calculationUtils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Save, Download, RefreshCcw } from "lucide-react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "@/components/ui/sonner";

export default function BreakEven() {
  const [activeTab, setActiveTab] = useState("input");
  const { 
    businessParams, 
    calculationResults, 
    isLoading, 
    saveAllData,
    refreshData 
  } = useBusinessContext();

  const breakEvenChartData = generateBreakEvenChartData(businessParams, calculationResults);
  const costBreakdownData = generateCostBreakdownData(businessParams, calculationResults);

  const handleExportPDF = () => {
    // Will be implemented in future updates
    toast({
      title: "قريباً",
      description: "سيتم إضافة ميزة تصدير التقرير كملف PDF في التحديثات القادمة."
    });
  };

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6 pb-10">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold tracking-tight">تحليل نقطة التعادل</h2>
          <div className="flex space-x-2 space-x-reverse">
            <Button 
              onClick={saveAllData} 
              disabled={isLoading}
              className="flex items-center gap-2"
            >
              <Save className="h-4 w-4" />
              حفظ البيانات
            </Button>
            <Button
              variant="outline"
              onClick={refreshData}
              disabled={isLoading}
              className="flex items-center gap-2"
            >
              <RefreshCcw className="h-4 w-4" />
              تحديث البيانات
            </Button>
            <Button 
              variant="outline" 
              onClick={handleExportPDF}
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              تصدير PDF
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="input">إدخال البيانات</TabsTrigger>
            <TabsTrigger value="report">التقرير والمؤشرات</TabsTrigger>
          </TabsList>
          
          <TabsContent value="input">
            <InputForm />
          </TabsContent>
          
          <TabsContent value="report">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1 md:col-span-3">
                <BreakEvenChart 
                  data={breakEvenChartData} 
                  breakEvenPoint={calculationResults.breakEvenUnits} 
                />
              </div>
              
              <div className="col-span-1 md:col-span-2">
                <RecommendationsCard 
                  businessParams={businessParams}
                  results={calculationResults}
                />
              </div>
              
              <div>
                <ProfitabilityChart 
                  revenue={calculationResults.totalMonthlySales} 
                  costs={calculationResults.totalMonthlyCost}
                  profit={calculationResults.monthlyProfit}
                />
              </div>
              
              <div className="col-span-1 md:col-span-3">
                <CostBreakdownChart 
                  data={costBreakdownData}
                />
              </div>
              
              <div className="col-span-1 md:col-span-3">
                <CostTrendsChart 
                  businessParams={businessParams}
                  results={calculationResults}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
