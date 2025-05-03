
import React from "react";
import { MarketingStrategy } from "@/types/business-info";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface MarketingBudgetInputsProps {
  data: MarketingStrategy;
  onUpdate: (data: Partial<MarketingStrategy>) => void;
}

export const MarketingBudgetInputs: React.FC<MarketingBudgetInputsProps> = ({ 
  data, 
  onUpdate 
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onUpdate({ [name]: Number(value) });
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="marketingBudget">الميزانية التسويقية الشهرية (ريال)</Label>
          <Input
            id="marketingBudget"
            name="marketingBudget"
            type="number"
            value={data.marketingBudget}
            onChange={handleInputChange}
            min={0}
            step={100}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="advertisingCostPercentage">نسبة تكلفة الإعلانات من الإيرادات (%)</Label>
          <Input
            id="advertisingCostPercentage"
            name="advertisingCostPercentage"
            type="number"
            value={data.advertisingCostPercentage}
            onChange={handleInputChange}
            min={0}
            max={100}
            step={0.1}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="contentProductionCost">تكلفة إنتاج المحتوى الشهرية (ريال)</Label>
          <Input
            id="contentProductionCost"
            name="contentProductionCost"
            type="number"
            value={data.contentProductionCost}
            onChange={handleInputChange}
            min={0}
            step={100}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="influencerMarketingCost">تكلفة التسويق بالمؤثرين الشهرية (ريال)</Label>
          <Input
            id="influencerMarketingCost"
            name="influencerMarketingCost"
            type="number"
            value={data.influencerMarketingCost}
            onChange={handleInputChange}
            min={0}
            step={100}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="marketingTeamCost">تكلفة فريق التسويق الشهرية (ريال)</Label>
          <Input
            id="marketingTeamCost"
            name="marketingTeamCost"
            type="number"
            value={data.marketingTeamCost}
            onChange={handleInputChange}
            min={0}
            step={100}
          />
        </div>
      </div>
    </>
  );
};
