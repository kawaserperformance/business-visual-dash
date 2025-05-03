
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { useAdBudgetAllocation } from "@/features/advertising/hooks/useAdBudgetAllocation";
import { BudgetForm } from "@/features/advertising/components/BudgetForm";
import { AdBudgetTabs } from "@/features/advertising/components/AdBudgetTabs";
import { BusinessProvider } from "@/contexts/BusinessContext";

export default function AdBudgetAllocation() {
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
  } = useAdBudgetAllocation();
  
  return (
    <BusinessProvider>
      <DashboardLayout>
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

          <AdBudgetTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            totalBudget={totalBudget}
            funnelDistribution={funnelDistribution}
            onDistributionChange={handleFunnelDistributionChange}
            validationError={validationError}
            generalStrategy={budgetPlan.generalStrategy}
          />
        </div>
      </DashboardLayout>
    </BusinessProvider>
  );
}
