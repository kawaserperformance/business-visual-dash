
import React from "react";
import { BudgetTabs } from "./BudgetTabs";
import { FunnelDistribution } from "../hooks/useFunnelDistribution";
import { Platform } from "../types/budget-plan";

interface AdBudgetTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  totalBudget: number;
  funnelDistribution: FunnelDistribution;
  onDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  validationError: string | null;
  generalStrategy: string[];
  platforms?: Platform[];
  handlePlatformSelection?: (platformId: string) => void;
  handlePercentageChange?: (platformId: string, value: number) => void;
  autoDistributePlatforms?: () => void;
}

export const AdBudgetTabs: React.FC<AdBudgetTabsProps> = ({
  activeTab,
  setActiveTab,
  totalBudget,
  funnelDistribution,
  onDistributionChange,
  validationError,
  generalStrategy,
  platforms = [],
  handlePlatformSelection,
  handlePercentageChange,
  autoDistributePlatforms
}) => {
  return (
    <BudgetTabs
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      totalBudget={totalBudget}
      funnelDistribution={funnelDistribution}
      handleFunnelDistributionChange={onDistributionChange}
      validationError={validationError}
      generalStrategy={generalStrategy}
      platforms={platforms}
      handlePlatformSelection={handlePlatformSelection}
      handlePercentageChange={handlePercentageChange}
      autoDistributePlatforms={autoDistributePlatforms}
    />
  );
};
