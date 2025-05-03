
import React from "react";
import { BudgetForm } from "@/features/advertising/components/BudgetForm";
import { BudgetTabs } from "@/features/advertising/components/BudgetTabs";
import { useAdvertisingBudget } from "@/features/advertising/hooks/useAdvertisingBudget";

export default function AdvertisingBudget() {
  const {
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
    handleFunnelDistributionChange,
    saveBudgetPlan,
    resetPlan,
    exportPDF
  } = useAdvertisingBudget();
  
  return (
    <div dir="rtl" className="space-y-6">
      <BudgetForm
        totalBudget={totalBudget}
        setTotalBudget={setTotalBudget}
        totalPercentage={100}
        saveBudgetPlan={saveBudgetPlan}
        resetPlan={resetPlan}
        exportPDF={exportPDF}
        simulatedBudget={simulatedBudget}
        setSimulatedBudget={setSimulatedBudget}
        planName={planName}
        setPlanName={setPlanName}
        scenarios={savedPlans}
      />

      <BudgetTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalBudget={totalBudget}
        funnelDistribution={funnelDistribution}
        handleFunnelDistributionChange={handleFunnelDistributionChange}
        validationError={validationError}
        generalStrategy={budgetPlan.generalStrategy}
      />
    </div>
  );
}
