
import React from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Activity, Gauge } from "lucide-react";
import { formatCurrency } from "@/utils/formatting/formatters";
import { CalculationResults } from "@/utils/calculationUtils";

interface KPISummaryCardsProps {
  calculationResults: CalculationResults;
}

export const KPISummaryCards: React.FC<KPISummaryCardsProps> = ({ calculationResults }) => {
  return (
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
  );
};
