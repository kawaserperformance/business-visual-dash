
import { useState } from "react";

interface UseBudgetConfigurationReturn {
  totalBudget: number;
  setTotalBudget: (value: number) => void;
  simulatedBudget: number;
  setSimulatedBudget: (value: number) => void;
  planName: string;
  setPlanName: (value: string) => void;
  activeTab: string;
  setActiveTab: (value: string) => void;
}

export const useBudgetConfiguration = (initialBudget: number = 10000): UseBudgetConfigurationReturn => {
  const [totalBudget, setTotalBudget] = useState<number>(initialBudget);
  const [simulatedBudget, setSimulatedBudget] = useState<number>(initialBudget);
  const [planName, setPlanName] = useState<string>("خطة تسويق جديدة");
  const [activeTab, setActiveTab] = useState<string>("funnel");

  return {
    totalBudget,
    setTotalBudget,
    simulatedBudget,
    setSimulatedBudget,
    planName,
    setPlanName,
    activeTab,
    setActiveTab
  };
};
