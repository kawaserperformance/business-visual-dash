
import React from "react";
import { Card } from "@/components/ui/card";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { ModernBarChart } from "@/components/charts/ModernBarChart";
import { formatCurrency } from "@/utils/formatting/formatters";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";

interface CostsTabContentProps {
  costBreakdownData: Array<{ name: string; value: number; fill: string }>;
  businessParams: BusinessParams;
  calculationResults: CalculationResults;
}

export const CostsTabContent: React.FC<CostsTabContentProps> = ({
  costBreakdownData,
  businessParams,
  calculationResults
}) => {
  return (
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
  );
};
