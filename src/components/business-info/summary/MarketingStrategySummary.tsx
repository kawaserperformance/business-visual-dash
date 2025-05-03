
import React from "react";
import { BarChart2 } from "lucide-react";
import { MarketingStrategy } from "@/types/business-info";
import { formatCurrency } from "@/utils/formatting/formatters";

interface MarketingStrategySummaryProps {
  marketingStrategy: MarketingStrategy;
}

export const MarketingStrategySummary: React.FC<MarketingStrategySummaryProps> = ({ marketingStrategy }) => {
  // تحسين طريقة التحقق من وجود قنوات التسويق
  const hasStrategy = marketingStrategy && 
    (Array.isArray(marketingStrategy.channels) && marketingStrategy.channels.length > 0 || 
     typeof marketingStrategy.marketingBudget === 'number' && marketingStrategy.marketingBudget > 0);
     
  const channelsCount = marketingStrategy && Array.isArray(marketingStrategy.channels) ? 
    marketingStrategy.channels.length : 0;
  
  // محتوى قسم استراتيجية التسويق
  const renderContent = () => {
    if (!marketingStrategy || !hasStrategy) {
      return <p className="text-muted-foreground text-sm">لم يتم تحديد استراتيجية تسويقية</p>;
    }
    
    return (
      <div className="space-y-2">
        <p className="text-sm">ميزانية التسويق: <span className="font-semibold">{formatCurrency(marketingStrategy.marketingBudget || 0)}</span></p>
        <p className="text-sm">عدد القنوات: <span className="font-semibold">{channelsCount}</span></p>
        <p className="text-sm">نسبة الإعلانات: <span className="font-semibold">{marketingStrategy.advertisingCostPercentage || 0}%</span></p>
      </div>
    );
  };
  
  return (
    <>
      <BarChart2 className="ml-2 h-5 w-5" />
      {renderContent()}
    </>
  );
};
