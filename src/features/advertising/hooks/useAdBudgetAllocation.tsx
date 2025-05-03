
import { useEffect } from "react";
import { useFunnelDistribution } from "./useFunnelDistribution";
import { useBudgetPlan } from "./useBudgetPlan";
import { useBudgetConfiguration } from "./useBudgetConfiguration";
import { getCurrentPlan } from "@/features/advertising/services/budgetStorage";

export const useAdBudgetAllocation = () => {
  const {
    totalBudget,
    setTotalBudget,
    simulatedBudget,
    setSimulatedBudget,
    planName,
    setPlanName,
    activeTab,
    setActiveTab
  } = useBudgetConfiguration();

  const {
    funnelDistribution,
    validationError,
    handleFunnelDistributionChange,
    autoDistributeFunnel
  } = useFunnelDistribution();

  const {
    budgetPlan,
    savedPlans,
    isEditing,
    setIsEditing,
    saveBudgetPlan,
    resetPlan,
    exportPDF
  } = useBudgetPlan({
    totalBudget,
    planName,
    funnelDistribution
  });

  // تحسين استخدام useEffect لتحميل الخطة الحالية مع مصفوفة التبعيات المناسبة
  useEffect(() => {
    const loadCurrentPlan = () => {
      const currentPlanResponse = getCurrentPlan();
      if (currentPlanResponse.success && currentPlanResponse.data) {
        setTotalBudget(currentPlanResponse.data.totalBudget);
        setSimulatedBudget(currentPlanResponse.data.totalBudget);
        setPlanName(currentPlanResponse.data.name);
      }
    };
    
    loadCurrentPlan();
  }, []); // تشغيل مرة واحدة فقط عند التحميل

  return {
    totalBudget,
    setTotalBudget,
    simulatedBudget,
    setSimulatedBudget,
    planName,
    setPlanName,
    funnelDistribution,
    budgetPlan,
    savedPlans,
    validationError,
    activeTab,
    setActiveTab,
    isEditing,
    handleFunnelDistributionChange,
    autoDistributeFunnel,
    saveBudgetPlan,
    resetPlan,
    exportPDF
  };
};
