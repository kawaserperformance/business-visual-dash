
import React from "react";
import { Card } from "@/components/ui/card";
import { ModernLineChart } from "@/components/charts/ModernLineChart";
import { ModernProgressBar } from "@/components/charts/ModernProgressBar";
import { formatCurrency } from "@/utils/formatting/formatters";
import { BusinessParams } from "@/utils/calculationUtils";

interface SalesTabContentProps {
  salesTrendData: Array<{ month: string; sales: number; profit: number }>;
  businessParams: BusinessParams;
  breakEvenProgress: number;
  breakEvenUnits: number;
}

export const SalesTabContent: React.FC<SalesTabContentProps> = ({ 
  salesTrendData,
  businessParams,
  breakEvenProgress,
  breakEvenUnits
}) => {
  return (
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
            description={`${businessParams.monthlyUnits} من أصل ${breakEvenUnits.toFixed(0)} وحدة`}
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
  );
};
