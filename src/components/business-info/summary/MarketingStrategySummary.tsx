
import React from "react";
import { BarChart2 } from "lucide-react";
import { MarketingStrategy } from "@/types/business-info";
import { formatCurrency } from "@/utils/calculationUtils";

interface MarketingStrategySummaryProps {
  marketingStrategy: MarketingStrategy;
}

export const MarketingStrategySummary: React.FC<MarketingStrategySummaryProps> = ({ marketingStrategy }) => {
  // Content for marketing strategy section
  const renderContent = () => {
    if (Array.isArray(marketingStrategy.channels) && marketingStrategy.channels.length > 0) {
      return (
        <div className="space-y-2">
          <p className="text-sm">ميزانية التسويق: <span className="font-semibold">{formatCurrency(marketingStrategy.marketingBudget)}</span></p>
          <p className="text-sm">عدد القنوات: <span className="font-semibold">{marketingStrategy.channels.length}</span></p>
          <p className="text-sm">نسبة الإعلانات: <span className="font-semibold">{marketingStrategy.advertisingCostPercentage}%</span></p>
        </div>
      );
    }
    
    return <p className="text-muted-foreground text-sm">لم يتم تحديد قنوات تسويقية</p>;
  };
  
  return (
    <>
      <BarChart2 className="ml-2 h-5 w-5" />
      {renderContent()}
    </>
  );
};
