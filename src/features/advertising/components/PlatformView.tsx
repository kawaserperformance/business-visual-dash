
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlatformList } from "./PlatformList";
import { ChartsView } from "./ChartsView";
import { StrategiesView } from "./StrategiesView";
import { Platform } from "@/features/advertising/types/budget-plan";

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
  generalStrategy
}) => {
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
      <TabsList className="grid w-full max-w-lg grid-cols-3">
        <TabsTrigger value="budget-config">
          الميزانية والتوزيع
        </TabsTrigger>
        <TabsTrigger value="charts">
          الرسوم البيانية
        </TabsTrigger>
        <TabsTrigger value="strategies">
          الاستراتيجيات
        </TabsTrigger>
      </TabsList>

      <TabsContent value="budget-config" className="space-y-6">
        <PlatformList
          platforms={platforms}
          handlePlatformSelection={handlePlatformSelection}
          handlePercentageChange={handlePercentageChange}
          totalPercentage={totalPercentage}
          validationError={validationError}
          autoDistribute={autoDistribute}
          totalBudget={totalBudget}
          setTotalBudget={setTotalBudget}
          isEditing={isEditing}
        />
      </TabsContent>

      <TabsContent value="charts" className="space-y-6">
        <ChartsView 
          platforms={platforms} 
          totalBudget={totalBudget}
        />
      </TabsContent>

      <TabsContent value="strategies" className="space-y-6">
        <StrategiesView 
          platforms={platforms.filter(p => p.isSelected)} 
          generalStrategy={generalStrategy}
        />
      </TabsContent>
    </Tabs>
  );
};
