
import React, { useState } from "react";
import { toast } from "@/components/ui/sonner";
import { SavePlanDialog } from "./SavePlanDialog";
import { useNavigate } from "react-router-dom";
import { BudgetHeader } from "./budget/BudgetHeader";
import { BudgetMarketingBanner } from "./budget/BudgetMarketingBanner";
import { BudgetActions } from "./budget/BudgetActions";
import { BudgetInputs } from "./budget/BudgetInputs";
import { BudgetSimulator } from "./budget/BudgetSimulator";

interface BudgetFormProps {
  totalBudget: number;
  setTotalBudget: (value: number) => void;
  totalPercentage: number;
  saveBudgetPlan: () => void;
  resetPlan: () => void;
  exportPDF: (language: "ar" | "en") => void;
  simulatedBudget: number;
  setSimulatedBudget: (value: number) => void;
  planName: string;
  setPlanName: (value: string) => void;
  scenarios?: any[];
}

export const BudgetForm: React.FC<BudgetFormProps> = ({
  totalBudget,
  setTotalBudget,
  totalPercentage,
  saveBudgetPlan,
  resetPlan,
  exportPDF,
  simulatedBudget,
  setSimulatedBudget,
  planName,
  setPlanName,
  scenarios = []
}) => {
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const navigate = useNavigate();

  // Check if a scenario with this name already exists
  const scenarioExists = scenarios.some(s => s && s.name === planName);

  const handleSavePlan = () => {
    saveBudgetPlan();
  };

  const handleSavePlanAndReturn = () => {
    saveBudgetPlan();
    toast.success("تم حفظ الخطة بنجاح، جاري العودة للوحة التحكم...");
    
    // Give time for the toast to be visible before navigating
    setTimeout(() => {
      navigate("/marketing");
    }, 1500);
  };

  const handleOpenSaveDialog = () => {
    setSaveDialogOpen(true);
  };

  const handleApplySimulatedBudget = () => {
    setTotalBudget(simulatedBudget);
  };

  return (
    <>
      <BudgetHeader />
      
      <BudgetMarketingBanner />

      <BudgetActions 
        onSaveClick={handleOpenSaveDialog}
        onExportArabicClick={() => exportPDF("ar")}
        onExportEnglishClick={() => exportPDF("en")}
        onResetClick={resetPlan}
      />

      <BudgetInputs
        planName={planName}
        totalBudget={totalBudget}
        onPlanNameChange={setPlanName}
        onTotalBudgetChange={setTotalBudget}
      />
      
      <BudgetSimulator
        simulatedBudget={simulatedBudget}
        totalBudget={totalBudget}
        onSimulatedBudgetChange={setSimulatedBudget}
        onApplySimulatedBudget={handleApplySimulatedBudget}
      />

      <SavePlanDialog
        open={saveDialogOpen}
        onOpenChange={setSaveDialogOpen}
        planName={planName}
        setPlanName={setPlanName}
        onSave={handleSavePlan}
        onSaveAndReturn={handleSavePlanAndReturn}
        scenarioExists={scenarioExists}
      />
    </>
  );
};
