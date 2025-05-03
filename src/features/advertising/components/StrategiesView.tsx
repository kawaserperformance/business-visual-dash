
import React from "react";
import { Accordion } from "@/components/ui/accordion";
import { GeneralStrategy } from "./strategies/GeneralStrategy";
import { PlatformStrategy } from "./strategies/PlatformStrategy";
import { FunnelDistribution } from "../hooks/useFunnelDistribution";
import { Platform } from "../types/budget-plan";
import { PlatformSelector } from "./PlatformSelector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface StrategiesViewProps {
  platforms: Platform[];
  generalStrategy: string[];
  funnelDistribution: FunnelDistribution;
  totalBudget: number;
  handlePlatformSelection?: (platformId: string) => void;
  handlePercentageChange?: (platformId: string, value: number) => void;
}

export const StrategiesView: React.FC<StrategiesViewProps> = ({
  platforms,
  generalStrategy,
  funnelDistribution,
  totalBudget,
  handlePlatformSelection,
  handlePercentageChange
}) => {
  const selectedPlatforms = platforms.filter(platform => platform.isSelected);
  
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-medium mb-4">استراتيجيات تخصيص الميزانية</h3>
      <p className="text-muted-foreground mb-6">
        توصيات مخصصة لتوزيع ميزانيتك الإعلانية بشكل فعال لتحقيق أهدافك التسويقية
      </p>
      
      {handlePlatformSelection && handlePercentageChange && (
        <Card className="mb-6">
          <CardHeader className="pb-2">
            <CardTitle>اختيار المنصات</CardTitle>
          </CardHeader>
          <CardContent>
            <PlatformSelector 
              platforms={platforms} 
              handlePlatformSelection={handlePlatformSelection}
              handlePercentageChange={handlePercentageChange}
              totalBudget={totalBudget}
            />
          </CardContent>
        </Card>
      )}
      
      <Accordion type="multiple" className="space-y-4">
        <GeneralStrategy generalStrategy={generalStrategy} />
        
        {selectedPlatforms.length > 0 ? (
          selectedPlatforms.map((platform) => (
            <PlatformStrategy key={platform.id} platform={platform} />
          ))
        ) : (
          <div className="py-4 text-center text-muted-foreground">
            لم يتم اختيار أي منصة. يرجى اختيار المنصات لعرض استراتيجيات التسويق المخصصة.
          </div>
        )}
      </Accordion>
    </div>
  );
}
