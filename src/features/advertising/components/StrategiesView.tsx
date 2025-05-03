
import React, { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion } from "@/components/ui/accordion";
import { Platform } from "../types/budget-plan";
import { InsightsRecommendations } from "./InsightsRecommendations";
import { Lightbulb } from "lucide-react";
import { ResultMetrics } from "../types";
import { PlatformStrategy } from "./strategies/PlatformStrategy";
import { GeneralStrategy } from "./strategies/GeneralStrategy";
import { InsightsGrouper } from "./strategies/InsightsGrouper";

interface StrategiesViewProps {
  platforms: Platform[];
  generalStrategy: string[];
}

export const StrategiesView: React.FC<StrategiesViewProps> = ({
  platforms,
  generalStrategy
}) => {
  // Generate insights data for recommendations
  const insightsData = useMemo(() => {
    // Create placeholder metrics data based on selected platforms
    const totalBudget = platforms.reduce((sum, p) => sum + p.budget, 0);
    const budgetRatio = totalBudget / 300000; // Base ratio on a standard budget
    
    const resultMetrics: ResultMetrics = {
      expectedSales: Math.round(9936000 * budgetRatio),
      openDeals: Math.round(276 * budgetRatio),
      sql: Math.round(1380 * budgetRatio),
      mql: Math.round(2300 * budgetRatio),
      spendingPercentage: 0.03,
      conversionValue: 36000,
      sqlConversion: 0.2,
      mqlConversion: 0.6,
    };
    
    // Create budget rows from platforms for insights
    const budgetRows = platforms.flatMap(platform => {
      const rows = [];
      
      // Add row for each funnel stage
      if (platform.funnelStages.tofu.budget > 0) {
        rows.push({
          id: `${platform.id}-tofu`,
          objective: platform.funnelStages.tofu.objective,
          budget: platform.funnelStages.tofu.budget,
          percentage: platform.funnelStages.tofu.percentage,
          costPerResult: 0.01,
          results: platform.funnelStages.tofu.budget / 0.01,
          cpm: 4,
          impressions: (platform.funnelStages.tofu.budget / 4) * 1000,
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "TOFU"
        });
      }
      
      if (platform.funnelStages.mofu.budget > 0) {
        rows.push({
          id: `${platform.id}-mofu`,
          objective: platform.funnelStages.mofu.objective,
          budget: platform.funnelStages.mofu.budget,
          percentage: platform.funnelStages.mofu.percentage,
          costPerResult: 0.1,
          results: platform.funnelStages.mofu.budget / 0.1,
          cpm: 8,
          impressions: (platform.funnelStages.mofu.budget / 8) * 1000,
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "MOFU"
        });
      }
      
      if (platform.funnelStages.bofu.budget > 0) {
        rows.push({
          id: `${platform.id}-bofu`,
          objective: platform.funnelStages.bofu.objective,
          budget: platform.funnelStages.bofu.budget,
          percentage: platform.funnelStages.bofu.percentage,
          costPerResult: 1,
          results: platform.funnelStages.bofu.budget / 1,
          cpm: 15,
          impressions: (platform.funnelStages.bofu.budget / 15) * 1000,
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "BOFU"
        });
      }
      
      return rows;
    });
      
    return { budgetRows, resultMetrics };
  }, [platforms]);

  const totalBudget = platforms.reduce((sum, p) => sum + p.budget, 0);
  const selectedPlatforms = platforms.filter(p => p.isSelected);

  return (
    <div className="space-y-6">
      {insightsData.budgetRows.length > 0 ? (
        <Card className="bg-gradient-to-br from-white to-purple-50">
          <CardHeader>
            <CardTitle className="flex items-center text-lg md:text-xl">
              <Lightbulb className="ml-2 text-primary" size={24} />
              التوصيات والرؤى
            </CardTitle>
          </CardHeader>
          <CardContent>
            <InsightsGrouper 
              budgetRows={insightsData.budgetRows} 
              totalBudget={totalBudget} 
              totalResults={insightsData.resultMetrics}
            />
          </CardContent>
        </Card>
      ) : (
        <div className="text-center p-6">
          <p>قم باختيار منصة واحدة على الأقل لعرض التوصيات</p>
        </div>
      )}
      
      <Accordion type="single" collapsible className="w-full">
        {selectedPlatforms.map((platform) => (
          <PlatformStrategy key={platform.id} platform={platform} />
        ))}
          
        <GeneralStrategy generalStrategy={generalStrategy} />
      </Accordion>
    </div>
  );
};
