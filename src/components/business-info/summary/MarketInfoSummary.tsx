
import React from "react";
import { Users } from "lucide-react";
import { MarketInfo } from "@/types/business-info";
import { formatCurrency } from "@/utils/formatting/formatters";

interface MarketInfoSummaryProps {
  marketInfo: MarketInfo;
}

export const MarketInfoSummary: React.FC<MarketInfoSummaryProps> = ({ marketInfo }) => {
  // تحسين التحقق من وجود البيانات وحساب عدد المنافسين
  const competitorsCount = Array.isArray(marketInfo?.competitors) ? marketInfo.competitors.length : 0;
  const hasMarketInfo = marketInfo && (
    marketInfo.targetMarket || 
    marketInfo.marketSize ||
    competitorsCount > 0
  );
  
  // Helper functions to handle string/number conversions
  const parseNumber = (value: string | number | undefined): number => {
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
      const parsed = parseFloat(value);
      return isNaN(parsed) ? 0 : parsed;
    }
    return 0;
  };

  // محتوى قسم معلومات السوق
  const renderContent = () => {
    if (!hasMarketInfo) {
      return <p className="text-muted-foreground text-sm">لم يتم إدخال معلومات السوق</p>;
    }
    
    return (
      <div className="space-y-2">
        <p className="text-sm">حجم السوق: <span className="font-semibold">{
          typeof marketInfo.marketSize === 'string' && !marketInfo.marketSize.includes("ريال") 
            ? formatCurrency(parseNumber(marketInfo.marketSize))
            : marketInfo.marketSize
        }</span></p>
        <p className="text-sm">الحصة السوقية: <span className="font-semibold">{marketInfo.marketShare || 0}{
          typeof marketInfo.marketShare === 'number' ? '%' : ''
        }</span></p>
        <p className="text-sm">معدل النمو: <span className="font-semibold">{marketInfo.marketGrowthRate || 0}%</span></p>
        <p className="text-sm">المنافسين: <span className="font-semibold">{competitorsCount}</span></p>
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
