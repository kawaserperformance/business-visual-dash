
import React from "react";
import { MarketingChannel } from "@/types/business-info";
import { formatCurrency } from "@/utils/formatting/formatters";

interface ChannelsSummaryProps {
  channels: MarketingChannel[];
  marketingBudget: number;
  remainingBudget: number;
}

export const ChannelsSummary: React.FC<ChannelsSummaryProps> = ({
  channels,
  marketingBudget,
  remainingBudget
}) => {
  // Calculate stats
  const totalChannels = channels.length;
  const totalAllocated = marketingBudget - remainingBudget;
  const allocationPercentage = marketingBudget > 0 ? 
    Math.round((totalAllocated / marketingBudget) * 100) : 0;
  
  return (
    <div className="bg-muted/30 p-4 rounded-lg">
      <h4 className="text-sm font-medium mb-2">ملخص توزيع الميزانية</h4>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
        <div>
          <div className="text-muted-foreground">عدد القنوات</div>
          <div className="font-medium mt-1">{totalChannels}</div>
        </div>
        <div>
          <div className="text-muted-foreground">الميزانية الكلية</div>
          <div className="font-medium mt-1">{formatCurrency(marketingBudget)}</div>
        </div>
        <div>
          <div className="text-muted-foreground">الميزانية المخصصة</div>
          <div className="font-medium mt-1">{formatCurrency(totalAllocated)}</div>
        </div>
        <div>
          <div className="text-muted-foreground">نسبة التوزيع</div>
          <div className="font-medium mt-1">{allocationPercentage}%</div>
        </div>
      </div>
    </div>
  );
};
