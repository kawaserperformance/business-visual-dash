
import React, { useState, useEffect } from "react";
import { BreakEvenChart } from "@/components/dashboard/BreakEvenChart";
import { InputForm } from "@/components/dashboard/InputForm";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { ProfitabilityChart } from "@/components/dashboard/ProfitabilityChart";
import { CostTrendsChart } from "@/components/dashboard/CostTrendsChart";
import { TargetProfitAnalysis } from "@/components/dashboard/TargetProfitAnalysis";
import { 
  generateBreakEvenChartData, 
  generateCostBreakdownData
} from "@/utils/calculationUtils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Save, Download, RefreshCcw } from "lucide-react";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { isOffline } from "@/integrations/supabase/client";

export default function BreakEven() {
  const [activeTab, setActiveTab] = useState("input");
  const [isExporting, setIsExporting] = useState(false);
  const [chartDataUpdated, setChartDataUpdated] = useState(false);
  const { 
    businessParams, 
    calculationResults, 
    isLoading, 
    saveAllData,
    refreshData,
    updateBusinessParams
  } = useBusinessContext();

  // Generate chart data whenever relevant parameters change
  // This ensures charts update when target profit changes
  const [breakEvenChartData, setBreakEvenChartData] = useState(
    generateBreakEvenChartData(businessParams, calculationResults)
  );
  const [costBreakdownData, setCostBreakdownData] = useState(
    generateCostBreakdownData(businessParams, calculationResults)
  );
  
  // Update chart data when relevant parameters change
  useEffect(() => {
    setBreakEvenChartData(generateBreakEvenChartData(businessParams, calculationResults));
    setCostBreakdownData(generateCostBreakdownData(businessParams, calculationResults));
    setChartDataUpdated(true);
    
    // Reset the flag after a short delay
    const timer = setTimeout(() => setChartDataUpdated(false), 300);
    return () => clearTimeout(timer);
  }, [businessParams, calculationResults]);

  const handleExportPDF = () => {
    setIsExporting(true);
    
    // Simulate export process
    setTimeout(() => {
      setIsExporting(false);
      toast("قريباً", {
        description: "سيتم إضافة ميزة تصدير التقرير كملف PDF في التحديثات القادمة."
      });
    }, 1000);
  };
  
  const handleSave = async () => {
    await saveAllData();
    
    if (isOffline()) {
      toast.info("تم حفظ البيانات محلياً", {
        description: "ستتم مزامنة البيانات عند استعادة الاتصال بالإنترنت."
      });
    } else {
      toast.success("تم حفظ البيانات بنجاح", {
        description: "تم حفظ وتخزين بيانات النشاط التجاري."
      });
    }
  };

  return (
    <div dir="rtl" className="space-y-6 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <h2 className="text-3xl font-bold tracking-tight">تحليل نقطة التعادل</h2>
        <div className="flex flex-wrap gap-2">
          <Button 
            onClick={handleSave} 
            disabled={isLoading}
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            حفظ البيانات
          </Button>
          <Button
            variant="outline"
            onClick={refreshData}
            disabled={isLoading || isOffline()}
            className="flex items-center gap-2"
          >
            <RefreshCcw className="h-4 w-4" />
            تحديث البيانات
          </Button>
          <Button 
            variant="outline" 
            onClick={handleExportPDF}
            disabled={isExporting}
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            تصدير PDF
          </Button>
        </div>
      </div>

      {isOffline() && (
        <Alert>
          <AlertTitle className="flex items-center gap-2">
            وضع عدم الاتصال <Badge variant="outline" className="bg-amber-100">Offline</Badge>
          </AlertTitle>
          <AlertDescription>
            أنت تعمل حالياً في وضع عدم الاتصال. سيتم حفظ التغييرات محلياً ومزامنتها عند استعادة الاتصال بالإنترنت.
          </AlertDescription>
        </Alert>
      )}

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
                results={calculationResults} 
              />
            </div>
            
            <div className="col-span-1 md:col-span-3">
              <TargetProfitAnalysis
                businessParams={businessParams}
                results={calculationResults}
                updateBusinessParams={updateBusinessParams}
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
  );
}
