
import { useState } from "react";
import { BusinessParams, calculateBusinessMetrics, generateSensitivityScenarios } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { logActivity } from "@/services/activityService";
import { toast } from "sonner";

export const useCostsData = () => {
  const [saveLoading, setSaveLoading] = useState<boolean>(false);
  
  const { 
    businessParams, 
    updateBusinessParams, 
    calculationResults: results,
    saveAllData 
  } = useBusinessContext();

  // Generate cost breakdown data for the pie chart
  const costBreakdownData = [
    { name: "التكاليف الثابتة", value: businessParams.monthlyFixedCost, color: "#2563eb" },
    { name: "تكاليف متغيرة", value: results.monthlyVariableCost, color: "#0d9488" },
    { name: "تكاليف التسويق", value: results.totalMarketingCost, color: "#7c3aed" },
  ];

  // Generate marketing cost breakdown data for the pie chart
  const marketingCostData = [
    { name: "تكاليف الإعلانات", value: businessParams.marketingCosts.advertisingCostPercentage * results.totalMonthlySales / 100, color: "#2563eb" },
    { name: "إنتاج المحتوى", value: businessParams.marketingCosts.contentProductionCost, color: "#0d9488" },
    { name: "تسويق المؤثرين", value: businessParams.marketingCosts.influencerCost, color: "#7c3aed" },
    { name: "فريق التسويق", value: businessParams.marketingCosts.marketingTeamCost, color: "#f59e0b" },
  ];

  // Generate sensitivity scenarios for the table
  const sensitivityScenarios = generateSensitivityScenarios(businessParams);

  // Handle parameter updates
  const handleUpdateParams = (params: Partial<BusinessParams>) => {
    updateBusinessParams(params);
  };

  // Handle saving data
  const handleSaveData = async () => {
    try {
      setSaveLoading(true);
      await saveAllData();
      
      // Log the activity
      await logActivity({
        action_type: "costs_updated",
        title: "تحليل نقطة التعادل",
        description: `تم تحديث بيانات التكاليف للمشروع`,
        related_data: {
          breakEvenUnits: results.breakEvenUnits,
          monthlyProfit: results.monthlyProfit,
          totalCost: results.totalMonthlyCost
        }
      });
      
      toast.success("تم حفظ البيانات بنجاح", {
        description: "تم حفظ معلمات وحسابات التكلفة بنجاح."
      });
    } catch (error) {
      console.error("Error saving cost data:", error);
      toast.error("حدث خطأ أثناء الحفظ", { 
        description: "يرجى المحاولة مرة أخرى لاحقاً."
      });
    } finally {
      setSaveLoading(false);
    }
  };

  return {
    saveLoading,
    businessParams,
    results,
    costBreakdownData,
    marketingCostData,
    sensitivityScenarios,
    handleUpdateParams,
    handleSaveData
  };
};
