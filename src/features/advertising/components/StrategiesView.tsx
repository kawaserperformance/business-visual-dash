import React from "react";
import { Accordion } from "@/components/ui/accordion";
import { GeneralStrategy } from "./strategies/GeneralStrategy";
import { PlatformStrategy } from "./strategies/PlatformStrategy";
import { FunnelDistribution } from "../hooks/useFunnelDistribution";
import { Platform } from "../types/budget-plan";

interface StrategiesViewProps {
  platforms: Platform[];
  generalStrategy: string[];
  funnelDistribution: FunnelDistribution;
  totalBudget: number;
}

export const StrategiesView: React.FC<StrategiesViewProps> = ({
  platforms,
  generalStrategy,
  funnelDistribution,
  totalBudget
}) => {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-medium mb-4">استراتيجيات تخصيص الميزانية</h3>
      <p className="text-muted-foreground mb-6">
        توصيات مخصصة لتوزيع ميزانيتك الإعلانية بشكل فعال لتحقيق أهدافك التسويقية
      </p>
      
      <Accordion type="multiple" className="space-y-4">
        <GeneralStrategy generalStrategy={generalStrategy} />
        
        {platforms.map((platform) => (
          <PlatformStrategy key={platform.id} platform={platform} />
        ))}
      </Accordion>
    </div>
  );
}
