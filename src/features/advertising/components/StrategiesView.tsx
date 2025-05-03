
import React, { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Platform } from "../types/budget-plan";
import { InsightsRecommendations } from "./InsightsRecommendations";
import { CheckCircle } from "lucide-react";
import { ResultMetrics } from "../types";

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

  return (
    <div className="space-y-6">
      {insightsData.budgetRows.length > 0 ? (
        <InsightsRecommendations 
          budgetRows={insightsData.budgetRows} 
          totalBudget={totalBudget} 
          totalResults={insightsData.resultMetrics}
        />
      ) : (
        <div className="text-center p-6">
          <p>قم باختيار منصة واحدة على الأقل لعرض التوصيات</p>
        </div>
      )}
      
      <Accordion type="single" collapsible className="w-full">
        {platforms
          .filter(p => p.isSelected)
          .map((platform) => (
            <AccordionItem key={platform.id} value={platform.id}>
              <AccordionTrigger className="text-lg">
                استراتيجية {platform.name}
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 py-2">
                  <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-md flex items-center">
                          <span className="inline-block w-3 h-3 rounded-full bg-purple-500 mr-2"></span> 
                          مرحلة الوعي
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <p className="text-sm text-muted-foreground mb-2">
                          {platform.funnelStages.tofu.objective}
                        </p>
                        <div className="flex justify-between text-sm">
                          <span>الميزانية:</span>
                          <span className="font-medium">
                            {platform.funnelStages.tofu.budget.toFixed(2)} ({platform.funnelStages.tofu.percentage}%)
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-md flex items-center">
                          <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-2"></span> 
                          مرحلة الاهتمام
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <p className="text-sm text-muted-foreground mb-2">
                          {platform.funnelStages.mofu.objective}
                        </p>
                        <div className="flex justify-between text-sm">
                          <span>الميزانية:</span>
                          <span className="font-medium">
                            {platform.funnelStages.mofu.budget.toFixed(2)} ({platform.funnelStages.mofu.percentage}%)
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader className="py-3">
                        <CardTitle className="text-md flex items-center">
                          <span className="inline-block w-3 h-3 rounded-full bg-amber-500 mr-2"></span> 
                          مرحلة التحويل
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="py-2">
                        <p className="text-sm text-muted-foreground mb-2">
                          {platform.funnelStages.bofu.objective}
                        </p>
                        <div className="flex justify-between text-sm">
                          <span>الميزانية:</span>
                          <span className="font-medium">
                            {platform.funnelStages.bofu.budget.toFixed(2)} ({platform.funnelStages.bofu.percentage}%)
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="font-medium mb-2">أفضل الممارسات:</h4>
                    <ul className="space-y-1 list-disc list-inside text-sm">
                      {platform.strategy.map((tip, index) => (
                        <li key={index}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
          
        <AccordionItem value="general">
          <AccordionTrigger className="text-lg">
            الاستراتيجية العامة وأفضل الممارسات
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {generalStrategy.map((strategy, index) => (
                <div key={index} className="flex items-start space-x-2 rtl:space-x-reverse">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <p>{strategy}</p>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};
