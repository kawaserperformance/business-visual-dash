
import React from "react";
import { Card } from "@/components/ui/card";
import { TrendingUp, Activity, Gauge, DollarSign, Target, BarChart2 } from "lucide-react";
import { formatCurrency } from "@/utils/formatting/formatters";
import { CalculationResults } from "@/utils/calculationUtils";
import { cn } from "@/lib/utils";

interface KPISummaryCardsProps {
  calculationResults: CalculationResults;
}

export const KPISummaryCards: React.FC<KPISummaryCardsProps> = ({ calculationResults }) => {
  const profitMargin = (calculationResults.monthlyProfit / calculationResults.totalMonthlySales) * 100;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <KPICard 
        title="المبيعات الشهرية"
        value={formatCurrency(calculationResults.totalMonthlySales)}
        icon={<TrendingUp className="h-10 w-10 text-primary opacity-80" />}
        color="primary"
      />
      
      <KPICard 
        title="الربح الشهري"
        value={formatCurrency(calculationResults.monthlyProfit)}
        icon={<Activity className="h-10 w-10 text-green-500 opacity-80" />}
        color="green-500"
      />
      
      <KPICard 
        title="نقطة التعادل"
        value={`${calculationResults.breakEvenUnits.toFixed(0)} وحدة`}
        icon={<Gauge className="h-10 w-10 text-orange-500 opacity-80" />}
        color="orange-500"
      />

      <KPICard 
        title="إجمالي التكاليف"
        value={formatCurrency(calculationResults.totalMonthlyCost)}
        icon={<DollarSign className="h-10 w-10 text-blue-500 opacity-80" />}
        color="blue-500"
      />

      <KPICard 
        title="هامش الربح"
        value={`${profitMargin.toFixed(1)}%`}
        icon={<Target className="h-10 w-10 text-indigo-500 opacity-80" />}
        color="indigo-500"
      />

      <KPICard 
        title="نسبة النمو المتوقعة"
        value="5.2%"
        icon={<BarChart2 className="h-10 w-10 text-purple-500 opacity-80" />}
        color="purple-500"
      />
    </div>
  );
};

interface KPICardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const KPICard: React.FC<KPICardProps> = ({ title, value, icon, color }) => {
  return (
    <Card className={cn("p-4 border-l-4", `border-${color}`)}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold">{value}</h3>
        </div>
        {icon}
      </div>
    </Card>
  );
};
