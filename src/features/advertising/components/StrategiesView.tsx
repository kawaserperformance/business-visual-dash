
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Platform } from "../types/budget-plan";
import { InsightsRecommendations } from "./InsightsRecommendations";
import { InsightsData } from "../types/budget-plan";
import { CheckCircle } from "lucide-react";

interface StrategiesViewProps {
  platforms: Platform[];
  insightsData: InsightsData;
  totalBudget: number;
  generalStrategy: string[];
}

export const StrategiesView: React.FC<StrategiesViewProps> = ({
  platforms,
  insightsData,
  totalBudget,
  generalStrategy
}) => {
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
