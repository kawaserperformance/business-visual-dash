
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessParams, CalculationResults, formatCurrency } from "@/utils/calculationUtils";

interface CostEfficiencyMetricsProps {
  businessParams: BusinessParams;
  results: CalculationResults;
}

export function CostEfficiencyMetrics({ businessParams, results }: CostEfficiencyMetricsProps) {
  // Calculate cost efficiency metrics
  const fixedCostRatio = (businessParams.monthlyFixedCost / results.totalMonthlyCost) * 100;
  const variableCostRatio = (results.monthlyVariableCost / results.totalMonthlyCost) * 100;
  const marketingCostRatio = (results.totalMarketingCost / results.totalMonthlyCost) * 100;
  
  // Calculate per unit metrics
  const fixedCostPerUnit = businessParams.monthlyFixedCost / businessParams.monthlyUnits;
  const variableCostPerUnit = results.monthlyVariableCost / businessParams.monthlyUnits;
  const marketingCostPerUnit = results.totalMarketingCost / businessParams.monthlyUnits;
  
  // Calculate capacity utilization (assuming 70% is standard, adjust as needed)
  const capacityUtilization = 70; // This would ideally be calculated from actual data
  
  // Calculate cost per revenue
  const costPerRevenueRatio = (results.totalMonthlyCost / results.totalMonthlySales) * 100;
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>مؤشرات كفاءة التكاليف</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">نسبة التكاليف الثابتة</p>
            <p className="font-bold text-xl">{fixedCostRatio.toFixed(1)}%</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">نسبة التكاليف المتغيرة</p>
            <p className="font-bold text-xl">{variableCostRatio.toFixed(1)}%</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">نسبة تكاليف التسويق</p>
            <p className="font-bold text-xl">{marketingCostRatio.toFixed(1)}%</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">تكلفة الوحدة الإجمالية</p>
            <p className="font-bold text-xl">{formatCurrency(results.unitCostWithVariableMargin)} ريال</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">التكلفة الثابتة للوحدة</p>
            <p className="font-bold text-xl">{formatCurrency(fixedCostPerUnit)} ريال</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">التكلفة المتغيرة للوحدة</p>
            <p className="font-bold text-xl">{formatCurrency(variableCostPerUnit)} ريال</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">تكلفة التسويق للوحدة</p>
            <p className="font-bold text-xl">{formatCurrency(marketingCostPerUnit)} ريال</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">نسبة التكلفة إلى الإيرادات</p>
            <p className={`font-bold text-xl ${costPerRevenueRatio < 80 ? 'text-green-600' : costPerRevenueRatio < 95 ? 'text-yellow-600' : 'text-red-600'}`}>
              {costPerRevenueRatio.toFixed(1)}%
            </p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">استغلال الطاقة الإنتاجية</p>
            <p className="font-bold text-xl">{capacityUtilization}%</p>
            <p className="text-xs text-muted-foreground">(تقدير افتراضي)</p>
          </div>
          
          <div className="bg-gray-50 p-3 rounded-lg border">
            <p className="text-sm text-muted-foreground">هامش الربح الإجمالي</p>
            <p className={`font-bold text-xl ${results.roi > 20 ? 'text-green-600' : results.roi > 10 ? 'text-yellow-600' : 'text-red-600'}`}>
              {results.roi.toFixed(1)}%
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
