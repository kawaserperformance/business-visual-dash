
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlatformList } from "./PlatformList";
import { ChartsView } from "./ChartsView";
import { StrategiesView } from "./StrategiesView";
import { Platform } from "@/features/advertising/types/budget-plan";
import { FunnelBudgetDistribution } from "./FunnelBudgetDistribution";

interface PlatformViewProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  platforms: Platform[];
  handlePlatformSelection: (platformId: string) => void;
  handlePercentageChange: (platformId: string, value: number) => void;
  totalPercentage: number;
  validationError: string | null;
  autoDistribute: () => void;
  totalBudget: number;
  setTotalBudget: (budget: number) => void;
  isEditing: boolean;
  generalStrategy: string[];
  funnelDistribution: { tofu: number; mofu: number; bofu: number };
  handleFunnelDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
}

export const PlatformView: React.FC<PlatformViewProps> = ({
  activeTab,
  setActiveTab,
  platforms,
  handlePlatformSelection,
  handlePercentageChange,
  totalPercentage,
  validationError,
  autoDistribute,
  totalBudget,
  setTotalBudget,
  isEditing,
  generalStrategy,
  funnelDistribution,
  handleFunnelDistributionChange
}) => {
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList className="grid w-full max-w-lg grid-cols-3">
        <TabsTrigger value="budget-config">
          القمع التسويقي
        </TabsTrigger>
        <TabsTrigger value="charts">
          الرسوم البيانية
        </TabsTrigger>
        <TabsTrigger value="strategies">
          الاستراتيجيات
        </TabsTrigger>
      </TabsList>

      <TabsContent value="budget-config" className="space-y-6">
        <FunnelBudgetDistribution
          totalBudget={totalBudget}
          funnelDistribution={funnelDistribution}
          onDistributionChange={handleFunnelDistributionChange}
          validationError={validationError}
        />
      </TabsContent>

      <TabsContent value="charts" className="space-y-6">
        <ChartsView 
          platforms={platforms} 
          totalBudget={totalBudget}
          funnelDistribution={funnelDistribution}
        />
      </TabsContent>

      <TabsContent value="strategies" className="space-y-6">
        <StrategiesView 
          platforms={platforms.filter(p => p.isSelected)} 
          generalStrategy={generalStrategy}
          funnelDistribution={funnelDistribution}
          totalBudget={totalBudget}
        />
      </TabsContent>
    </Tabs>
  );
};
