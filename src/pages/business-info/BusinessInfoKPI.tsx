
import React, { useMemo } from "react";
import { useOutletContext } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, BarChart3, Gauge, LineChart, TrendingUp } from "lucide-react";
import { BusinessInformation } from "@/types/business-info";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { formatCurrency } from "@/utils/formatting/formatters";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { ModernBarChart } from "@/components/charts/ModernBarChart";
import { ModernProgressBar } from "@/components/charts/ModernProgressBar";
import { ModernPieChart } from "@/components/charts/ModernPieChart";

type BusinessInfoContextType = {
  businessInfo: BusinessInformation;
  isLoading: boolean;
};

export default function BusinessInfoKPI() {
  const { businessInfo, isLoading } = useOutletContext<BusinessInfoContextType>();
  const { calculationResults, businessParams } = useBusinessContext();
  
  // Generate sample trend data (in a real scenario, this would come from historical data)
  const salesTrendData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      month: `${i + 1}`,
      sales: calculationResults.totalMonthlySales * (0.9 + Math.random() * 0.2),
      profit: calculationResults.monthlyProfit * (0.85 + Math.random() * 0.3),
    }));
  }, [calculationResults.totalMonthlySales, calculationResults.monthlyProfit]);

  // Generate cost breakdown data
  const costBreakdownData = [
    { 
      name: "التكاليف الثابتة", 
      value: businessParams.monthlyFixedCost,
      fill: "#1E40AF"
    },
    { 
      name: "التكاليف المتغيرة", 
      value: calculationResults.monthlyVariableCost,
      fill: "#3B82F6" 
    },
    { 
      name: "تكاليف التسويق", 
      value: calculationResults.totalMarketingCost,
      fill: "#60A5FA" 
    },
  ];
  
  // Break-even progress calculation
  const breakEvenProgress = Math.min(
    (businessParams.monthlyUnits / calculationResults.breakEvenUnits) * 100, 
    100
  );
  
  // Profit margin calculation (as percentage)
  const profitMargin = (calculationResults.monthlyProfit / calculationResults.totalMonthlySales) * 100;
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-2xl font-bold">مؤشرات الأداء الرئيسية</h1>
        <p className="text-muted-foreground">
          مراقبة المقاييس الرئيسية والأداء الشامل للنشاط التجاري
        </p>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-l-4 border-primary">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-muted-foreground">المبيعات الشهرية</p>
              <h3 className="text-2xl font-bold">{formatCurrency(calculationResults.totalMonthlySales)}</h3>
            </div>
            <TrendingUp className="h-10 w-10 text-primary opacity-80" />
          </div>
        </Card>
        
        <Card className="p-4 border-l-4 border-green-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-muted-foreground">الربح الشهري</p>
              <h3 className="text-2xl font-bold">{formatCurrency(calculationResults.monthlyProfit)}</h3>
            </div>
            <Activity className="h-10 w-10 text-green-500 opacity-80" />
          </div>
        </Card>
        
        <Card className="p-4 border-l-4 border-orange-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium text-muted-foreground">نقطة التعادل</p>
              <h3 className="text-2xl font-bold">{calculationResults.breakEvenUnits.toFixed(0)} وحدة</h3>
            </div>
            <Gauge className="h-10 w-10 text-orange-500 opacity-80" />
          </div>
        </Card>
      </div>

      {/* KPI Tabs and Visualizations */}
      <Tabs defaultValue="sales" className="w-full">
        <TabsList className="w-full bg-card mb-6">
          <TabsTrigger value="sales" className="flex-1">المبيعات</TabsTrigger>
          <TabsTrigger value="costs" className="flex-1">التكاليف</TabsTrigger>
          <TabsTrigger value="profitability" className="flex-1">الربحية</TabsTrigger>
        </TabsList>
        
        {/* Sales Tab Content */}
        <TabsContent value="sales" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">اتجاه المبيعات</h3>
              <div className="h-64">
                <ModernLineChart 
                  data={salesTrendData}
                  xAxisDataKey="month"
                  lines={[
                    { dataKey: "sales", name: "المبيعات" }
                  ]}
                  tooltipFormatter={(value) => formatCurrency(value)}
                />
              </div>
            </Card>
            
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">المبيعات مقابل نقطة التعادل</h3>
              <div className="pt-6">
                <ModernProgressBar 
                  value={breakEvenProgress}
                  label={`${breakEvenProgress.toFixed(1)}%`}
                  description={`${businessParams.monthlyUnits} من أصل ${calculationResults.breakEvenUnits.toFixed(0)} وحدة`}
                  thresholds={[
                    { value: 60, color: "bg-red-500" },
                    { value: 80, color: "bg-yellow-500" },
                    { value: 100, color: "bg-green-500" },
                  ]}
                />
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-sm text-muted-foreground mb-2">
                  {breakEvenProgress >= 100 ? 
                    "تم تجاوز نقطة التعادل! 🎉" : 
                    `${(100 - breakEvenProgress).toFixed(1)}% للوصول إلى نقطة التعادل`
                  }
                </p>
              </div>
            </Card>
          </div>
        </TabsContent>
        
        {/* Costs Tab Content */}
        <TabsContent value="costs" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">توزيع التكاليف</h3>
              <div className="h-64">
                <ModernPieChart 
                  data={costBreakdownData}
                  nameKey="name"
                  dataKey="value"
                  tooltipFormatter={(value) => formatCurrency(value)}
                />
              </div>
            </Card>
            
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">مقارنة التكاليف الثابتة والمتغيرة</h3>
              <div className="h-64">
                <ModernBarChart 
                  data={[{
                    name: "التكاليف الشهرية",
                    "التكاليف الثابتة": businessParams.monthlyFixedCost,
                    "التكاليف المتغيرة": calculationResults.monthlyVariableCost,
                    "تكاليف التسويق": calculationResults.totalMarketingCost,
                  }]}
                  bars={[
                    { dataKey: "التكاليف الثابتة", colorKey: "primary" },
                    { dataKey: "التكاليف المتغيرة", colorKey: "secondary" },
                    { dataKey: "تكاليف التسويق", colorKey: "accent" },
                  ]}
                  tooltipFormatter={(value) => formatCurrency(value)}
                />
              </div>
            </Card>
          </div>
        </TabsContent>
        
        {/* Profitability Tab Content */}
        <TabsContent value="profitability" className="mt-0">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">اتجاه الربحية</h3>
              <div className="h-64">
                <ModernLineChart 
                  data={salesTrendData}
                  xAxisDataKey="month"
                  lines={[
                    { dataKey: "profit", name: "الربح", colorKey: "success" }
                  ]}
                  tooltipFormatter={(value) => formatCurrency(value)}
                />
              </div>
            </Card>
            
            <Card className="p-4">
              <h3 className="text-lg font-semibold mb-4">هامش الربح</h3>
              <div className="pt-6">
                <ModernProgressBar 
                  value={profitMargin}
                  label={`${profitMargin.toFixed(1)}%`}
                  description="هامش الربح من إجمالي المبيعات"
                  thresholds={[
                    { value: 15, color: "bg-red-500" },
                    { value: 25, color: "bg-yellow-500" },
                    { value: 35, color: "bg-green-500" },
                  ]}
                />
              </div>
              
              <div className="mt-8 grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-sm text-muted-foreground">العائد على الاستثمار</p>
                  <p className="text-xl font-bold text-green-600">{calculationResults.roi.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">فترة الاسترداد</p>
                  <p className="text-xl font-bold">
                    {calculationResults.paybackPeriodMonths.toFixed(1)} شهر
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
