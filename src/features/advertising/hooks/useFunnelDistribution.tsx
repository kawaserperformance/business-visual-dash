
import { useState, useEffect } from "react";
import { toast } from "@/components/ui/sonner";

export interface FunnelDistribution {
  tofu: number;
  mofu: number;
  bofu: number;
}

interface UseFunnelDistributionReturn {
  funnelDistribution: FunnelDistribution;
  validationError: string | null;
  handleFunnelDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  autoDistributeFunnel: () => void;
}

export const useFunnelDistribution = (initialDistribution = { tofu: 40, mofu: 40, bofu: 20 }): UseFunnelDistributionReturn => {
  const [funnelDistribution, setFunnelDistribution] = useState<FunnelDistribution>(initialDistribution);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Validate funnel distribution total
  useEffect(() => {
    const total = funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu;
    
    if (total !== 100) {
      setValidationError(`مجموع نسب توزيع القمع التسويقي يجب أن يساوي 100% (النسبة الحالية: ${total}%)`);
    } else {
      setValidationError(null);
    }
  }, [funnelDistribution]);

  // Handle funnel stage percentage change
  const handleFunnelDistributionChange = (stage: "tofu" | "mofu" | "bofu", value: number) => {
    setFunnelDistribution(prev => {
      // Calculate how much we're changing this stage by
      const change = value - prev[stage];
      
      // If the change is 0, don't do anything
      if (change === 0) return prev;
      
      // Get the other two stages
      const otherStages = ["tofu", "mofu", "bofu"].filter(s => s !== stage) as Array<"tofu" | "mofu" | "bofu">;
      
      // Calculate the total of the other two stages
      const otherTotal = otherStages.reduce((total, s) => total + prev[s], 0);
      
      if (otherTotal === 0) {
        // If other stages are 0, set this stage to value and leave others at 0
        return { ...prev, [stage]: value };
      }
      
      // Calculate new values for other stages
      const newOtherValues = otherStages.map(s => {
        const proportion = prev[s] / otherTotal;
        // Decrease by proportion of change
        return Math.max(0, prev[s] - (change * proportion));
      });
      
      // Create new distribution
      return {
        ...prev,
        [stage]: value,
        [otherStages[0]]: newOtherValues[0],
        [otherStages[1]]: newOtherValues[1]
      };
    });
  };

  // Auto-distribute funnel percentages evenly
  const autoDistributeFunnel = () => {
    setFunnelDistribution({
      tofu: 33.33,
      mofu: 33.33,
      bofu: 33.34
    });
    toast.success("تم توزيع نسب القمع التسويقي بالتساوي");
  };
  
  return {
    funnelDistribution,
    validationError,
    handleFunnelDistributionChange,
    autoDistributeFunnel
  };
};
