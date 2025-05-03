
import React from "react";
import { BudgetRow, ResultMetrics } from "@/features/advertising/types";
import { BudgetConfiguration } from "./BudgetConfiguration";
import { BudgetDistributionChart } from "./BudgetDistributionChart";
import { ExpectedResults } from "./ExpectedResults";
import { ROIProjection } from "./ROIProjection";
import { InsightsRecommendations } from "./InsightsRecommendations";

interface ObjectiveViewProps {
  totalBudget: number;
  setTotalBudget: (budget: number) => void;
  simulatedBudget: number;
  setSimulatedBudget: (budget: number) => void;
  budgetRows: BudgetRow[];
  handleBudgetChange: (id: string, value: number) => void;
  handleCPMChange: (id: string, value: number) => void;
  handleCostPerResultChange: (id: string, value: number) => void;
  toggleRowActive: (id: string) => void;
  totalResults: ResultMetrics;
  isEditing: boolean;
}

export const ObjectiveView: React.FC<ObjectiveViewProps> = ({
  totalBudget,
  setTotalBudget,
  simulatedBudget,
  setSimulatedBudget,
  budgetRows,
  handleBudgetChange,
  handleCPMChange,
  handleCostPerResultChange,
  toggleRowActive,
  totalResults,
  isEditing,
}) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BudgetConfiguration
          totalBudget={totalBudget}
          setTotalBudget={setTotalBudget}
          simulatedBudget={simulatedBudget}
          setSimulatedBudget={setSimulatedBudget}
          budgetRows={budgetRows}
          handleBudgetChange={handleBudgetChange}
          handleCPMChange={handleCPMChange}
          handleCostPerResultChange={handleCostPerResultChange}
          toggleRowActive={toggleRowActive}
          isEditing={isEditing}
        />
        <BudgetDistributionChart budgetRows={budgetRows} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpectedResults totalResults={totalResults} />
        <ROIProjection totalBudget={totalBudget} />
      </div>

      <InsightsRecommendations
        budgetRows={budgetRows}
        totalBudget={totalBudget}
        totalResults={totalResults}
      />
    </div>
  );
};
