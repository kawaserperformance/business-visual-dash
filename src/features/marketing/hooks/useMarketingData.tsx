
import React, { useState, useEffect } from "react";
import { 
  generateMarketingCostData, 
  calculateBusinessMetrics, 
  BusinessParams,
  FunnelDistribution,
  CalculationResults
} from "@/utils/calculationUtils";

export function useMarketingData() {
  const [funnelDistribution, setFunnelDistribution] = useState<FunnelDistribution>({
    tofu: 40,
    mofu: 40,
    bofu: 20
  });
  
  const [businessParams] = React.useState<BusinessParams>({
    monthlyUnits: 1000,
    unitDirectCost: 3500,
    monthlyFixedCost: 60000,
    profitMargin: 0.3,
    variableCostMargin: 0.1,
    marketingCosts: {
      advertisingCostPercentage: 10,
      advertisingTaxRate: 0.14,
      contentProductionCost: 15000,
      influencerCost: 30000,
      marketingTeamCost: 25000,
    },
    funnelDistribution: {
      tofu: 40,
      mofu: 40,
      bofu: 20
    }
  });
  
  // Update funnel distribution in business params when it changes
  useEffect(() => {
    businessParams.funnelDistribution = funnelDistribution;
  }, [funnelDistribution, businessParams]);

  const results = calculateBusinessMetrics(businessParams);
  const marketingCostData = generateMarketingCostData(businessParams, results);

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
      
      // Calculate the proportion to distribute the change among other stages
      const proportions = otherStages.map(s => prev[s] / otherTotal);
      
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

  const validationError = funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu !== 100
    ? "مجموع نسب توزيع القمع التسويقي يجب أن تكون 100%"
    : null;

  // Prepare data for the funnel chart
  const funnelChartData = [
    { 
      name: "الوعي (TOFU)",
      value: results.funnelBudget?.tofu || 0
    },
    {
      name: "الاهتمام (MOFU)",
      value: results.funnelBudget?.mofu || 0
    },
    {
      name: "التحويل (BOFU)",
      value: results.funnelBudget?.bofu || 0
    }
  ];

  return {
    funnelDistribution,
    results,
    marketingCostData,
    handleFunnelDistributionChange,
    validationError,
    funnelChartData,
    businessParams
  };
}
