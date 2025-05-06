
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CostsHeader } from "@/components/dashboard/CostsHeader";
import { CostBreakdownChart } from "@/components/dashboard/CostBreakdownChart";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { CostEfficiencyMetrics } from "@/components/dashboard/CostEfficiencyMetrics";
import { useBusinessData } from "@/hooks/business/useBusinessData";
import { useCostsData } from "@/hooks/useCostsData";
import { calculateBusinessMetrics } from "@/utils/calculationUtils";

const Costs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const { businessParams } = useBusinessData();
  
  // حساب النتائج باستخدام معلمات الأعمال
  const calculationResults = businessParams
    ? calculateBusinessMetrics(businessParams)
    : null;

  // استخدام hook تحليل التكاليف
  const {
    costBreakdownData,
    marketingCostData,
    recommendations,
    additionalAnalytics,
  } = useCostsData(
    businessParams ?? {} as any,
    calculationResults ?? {} as any
  );

  return (
    <div className="container mx-auto py-6 space-y-6">
      <CostsHeader />
      
      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
          <TabsTrigger value="breakdown">تفاصيل التكاليف</TabsTrigger>
          <TabsTrigger value="recommendations">توصيات</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CostBreakdownChart data={costBreakdownData} />
            <MarketingCostsChart data={marketingCostData} />
          </div>
          <CostEfficiencyMetrics 
            metrics={additionalAnalytics} 
            calculationResults={calculationResults} 
          />
        </TabsContent>

        <TabsContent value="breakdown" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>تفاصيل مصادر التكلفة</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">المصدر</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">القيمة</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">النسبة</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {costBreakdownData.map((item, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.value.toLocaleString()} ر.س</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {calculationResults ? 
                              `${(item.value / calculationResults.totalMonthlyCost * 100).toFixed(1)}%` : 
                              '0%'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>تفاصيل تكاليف التسويق</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">البند</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">القيمة</th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">النسبة</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {marketingCostData.map((item, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.value.toLocaleString()} ر.س</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {calculationResults && calculationResults.totalMarketingCost ? 
                              `${(item.value / calculationResults.totalMarketingCost * 100).toFixed(1)}%` : 
                              '0%'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-6">
          <RecommendationsCard recommendations={recommendations} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Costs;
