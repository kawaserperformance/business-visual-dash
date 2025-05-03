
import { useState } from "react";
import { BusinessParams, calculateBusinessMetrics, generateSensitivityScenarios } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";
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
    { name: "التكاليف الثابتة", value: results.monthlyFixedCost },
    { name: "تكاليف متغيرة", value: results.monthlyVariableCost },
    { name: "تكاليف التسويق", value: results.totalMarketingCost },
  ];

  // Generate marketing cost breakdown data for the pie chart
  const marketingCostData = [
    { name: "تكاليف الإعلانات", value: results.marketingCosts.advertisingCost },
    { name: "إنتاج المحتوى", value: results.marketingCosts.contentProductionCost },
    { name: "تسويق المؤثرين", value: results.marketingCosts.influencerCost },
    { name: "فريق التسويق", value: results.marketingCosts.marketingTeamCost },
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
