
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Filter, Lightbulb, PieChart, ListFilter } from "lucide-react";
import { FunnelBudgetDistribution } from "./FunnelBudgetDistribution";
import { ChartsView } from "./ChartsView";
import { StrategiesView } from "./StrategiesView";
import { Platform } from "../types/budget-plan";
import { PlatformList } from "./PlatformList";

interface BudgetTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  totalBudget: number;
  funnelDistribution: { tofu: number; mofu: number; bofu: number };
  handleFunnelDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  validationError: string | null;
  generalStrategy: string[];
  platforms?: Platform[];
  handlePlatformSelection?: (platformId: string) => void;
  handlePercentageChange?: (platformId: string, value: number) => void;
  autoDistributePlatforms?: () => void;
}

export const BudgetTabs: React.FC<BudgetTabsProps> = ({
  activeTab,
  setActiveTab,
  totalBudget,
  funnelDistribution,
  handleFunnelDistributionChange,
  validationError,
  generalStrategy,
  platforms = [],
  handlePlatformSelection,
  handlePercentageChange,
  autoDistributePlatforms
}) => {
  // حساب إجمالي النسبة المستخدمة
  const totalPercentage = platforms
    .filter(platform => platform.isSelected)
    .reduce((total, platform) => total + platform.percentage, 0);

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList className="grid w-full max-w-xl grid-cols-4">
        <TabsTrigger value="funnel" className="flex gap-2 items-center">
          <Filter className="h-4 w-4" />
          <span>القمع</span>
        </TabsTrigger>
        <TabsTrigger value="platforms" className="flex gap-2 items-center">
          <ListFilter className="h-4 w-4" />
          <span>المنصات</span>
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
      
      <TabsContent value="platforms" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            {handlePlatformSelection && handlePercentageChange && platforms && (
              <PlatformList
                platforms={platforms}
                handlePlatformSelection={handlePlatformSelection}
                handlePercentageChange={handlePercentageChange}
                totalPercentage={totalPercentage}
                validationError={validationError}
                autoDistribute={autoDistributePlatforms || (() => {})}
                totalBudget={totalBudget}
                setTotalBudget={(v) => {}}
                isEditing={false}
              />
            )}
          </CardContent>
        </Card>
      </TabsContent>
      
      <TabsContent value="charts" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <ChartsView
              platforms={platforms?.filter(p => p.isSelected) || []}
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
              platforms={platforms?.filter(p => p.isSelected) || []}
              generalStrategy={generalStrategy}
              funnelDistribution={funnelDistribution}
              totalBudget={totalBudget}
              handlePlatformSelection={handlePlatformSelection}
              handlePercentageChange={handlePercentageChange}
            />
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
};
