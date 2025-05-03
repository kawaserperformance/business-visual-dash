
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Filter, Lightbulb, PieChart } from "lucide-react";
import { FunnelBudgetDistribution } from "./FunnelBudgetDistribution";
import { ChartsView } from "./ChartsView";
import { StrategiesView } from "./StrategiesView";

interface BudgetTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  totalBudget: number;
  funnelDistribution: { tofu: number; mofu: number; bofu: number };
  handleFunnelDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  validationError: string | null;
  generalStrategy: string[];
}

export const BudgetTabs: React.FC<BudgetTabsProps> = ({
  activeTab,
  setActiveTab,
  totalBudget,
  funnelDistribution,
  handleFunnelDistributionChange,
  validationError,
  generalStrategy
}) => {
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList className="grid w-full max-w-lg grid-cols-3">
        <TabsTrigger value="funnel" className="flex gap-2 items-center">
          <Filter className="h-4 w-4" />
          <span>القمع التسويقي</span>
        </TabsTrigger>
        <TabsTrigger value="charts" className="flex gap-2 items-center">
          <PieChart className="h-4 w-4" />
          <span>الرسوم البيانية</span>
        </TabsTrigger>
        <TabsTrigger value="strategies" className="flex gap-2 items-center">
          <Lightbulb className="h-4 w-4" />
          <span>الاستراتيجيات</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent value="funnel" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <FunnelBudgetDistribution
              totalBudget={totalBudget}
              funnelDistribution={funnelDistribution}
              onDistributionChange={handleFunnelDistributionChange}
              validationError={validationError}
            />
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="charts" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <ChartsView
              platforms={[]}
              totalBudget={totalBudget}
              funnelDistribution={funnelDistribution}
            />
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="strategies" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <StrategiesView
              platforms={[]}
              generalStrategy={generalStrategy}
              funnelDistribution={funnelDistribution}
              totalBudget={totalBudget}
            />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};
