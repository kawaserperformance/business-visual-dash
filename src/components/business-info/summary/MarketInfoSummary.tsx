
import React from "react";
import { Users } from "lucide-react";
import { MarketInfo } from "@/types/business-info";
import { formatCurrency } from "@/utils/calculationUtils";

interface MarketInfoSummaryProps {
  marketInfo: MarketInfo;
}

export const MarketInfoSummary: React.FC<MarketInfoSummaryProps> = ({ marketInfo }) => {
  // Content for market info section
  const renderContent = () => {
    if (!marketInfo.targetMarket) {
      return <p className="text-muted-foreground text-sm">لم يتم إدخال معلومات السوق</p>;
    }
    
    return (
      <div className="space-y-2">
        <p className="text-sm">حجم السوق: <span className="font-semibold">{formatCurrency(marketInfo.marketSize)}</span></p>
        <p className="text-sm">الحصة السوقية: <span className="font-semibold">{marketInfo.marketShare}%</span></p>
        <p className="text-sm">معدل النمو: <span className="font-semibold">{marketInfo.marketGrowthRate}%</span></p>
        <p className="text-sm">المنافسين: <span className="font-semibold">
          {Array.isArray(marketInfo.competitors) ? marketInfo.competitors.length : 0}
        </span></p>
      </div>
    );
  };
  
  return (
    <>
      <Users className="ml-2 h-5 w-5" />
      {renderContent()}
    </>
  );
};
