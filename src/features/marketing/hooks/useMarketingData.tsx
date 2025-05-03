import React, { useState, useEffect } from "react";
import { 
  generateMarketingCostData, 
  calculateBusinessMetrics, 
  FunnelDistribution,
  CalculationResults
} from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { notification, NotificationIds } from "@/utils/notification";
import { formatCurrency } from "@/utils/formatting/formatters";
import { useDebouncedNotification } from "@/hooks/useDebouncedNotification";

export function useMarketingData() {
  const { 
    businessParams,
    calculationResults, 
    updateBusinessParams,
    businessInfo,
    updateBusinessInfo,
    saveAllData
  } = useBusinessContext();
  
  const { debouncedNotify } = useDebouncedNotification(1000);
  
  // Use funnelDistribution from businessParams but keep it in local state for UI updates
  const [funnelDistribution, setFunnelDistribution] = useState<FunnelDistribution>({
    tofu: businessParams.funnelDistribution.tofu,
    mofu: businessParams.funnelDistribution.mofu,
    bofu: businessParams.funnelDistribution.bofu
  });
  
  // Sync local state with businessParams whenever they change
  useEffect(() => {
    setFunnelDistribution(businessParams.funnelDistribution);
  }, [businessParams.funnelDistribution]);

  // Update funnel distribution in business params and marketingStrategy when it changes locally
  useEffect(() => {
    // Only update if the values are different to avoid unnecessary updates
    if (
      funnelDistribution.tofu !== businessParams.funnelDistribution.tofu ||
      funnelDistribution.mofu !== businessParams.funnelDistribution.mofu ||
      funnelDistribution.bofu !== businessParams.funnelDistribution.bofu
    ) {
      updateBusinessParams({
        funnelDistribution: funnelDistribution
      });
      
      // Also update marketingStrategy in businessInfo if available
      if (businessInfo?.marketingStrategy) {
        const updatedMarketingStrategy = {
          ...businessInfo.marketingStrategy,
          // Store the funnel distribution in marketingStrategy too for consistency
          funnelDistribution: funnelDistribution
        };
        updateBusinessInfo('marketingStrategy', updatedMarketingStrategy);
      }
    }
  }, [funnelDistribution, updateBusinessParams, businessInfo, updateBusinessInfo]);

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
        return Math.max(0, Math.round(prev[s] - (change * proportion)));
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

  // Save changes to Supabase/localStorage
  const handleSaveChanges = async () => {
    try {
      // Show saving notification
      notification.notify('info', "جارٍ حفظ استراتيجية التسويق...", {
        id: "marketing-strategy-save",
        duration: 2000
      });
      
      await saveAllData();
      
      debouncedNotify('success', "تم حفظ استراتيجية التسويق", "marketing-strategy-save", {
        description: "تم حفظ تغييرات استراتيجية التسويق بنجاح"
      });
    } catch (error) {
      notification.notify('error', "حدث خطأ أثناء حفظ البيانات", {
        id: "marketing-strategy-save",
        description: error instanceof Error ? error.message : "حدث خطأ غير متوقع"
      });
    }
  };

  const validationError = funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu !== 100
    ? "مجموع نسب توزيع القمع التسويقي يجب أن تكون 100%"
    : null;

  // Generate marketing cost data using the actual business parameters and calculation results
  const marketingCostData = generateMarketingCostData(businessParams, calculationResults);

  // Prepare data for the funnel chart
  const funnelChartData = [
    { 
      name: "الوعي (TOFU)",
      value: calculationResults.funnelBudget?.tofu || 0
    },
    {
      name: "الاهتمام (MOFU)",
      value: calculationResults.funnelBudget?.mofu || 0
    },
    {
      name: "التحويل (BOFU)",
      value: calculationResults.funnelBudget?.bofu || 0
    }
  ].filter(item => item.value > 0); // Only include items with positive values

  return {
    funnelDistribution,
    results: calculationResults,
    marketingCostData,
    handleFunnelDistributionChange,
    handleSaveChanges,
    validationError,
    funnelChartData,
    businessParams
  };
}
