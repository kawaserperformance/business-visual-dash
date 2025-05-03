
import React from "react";
import { FunnelBudgetDistribution } from "@/features/advertising/components/FunnelBudgetDistribution";
import { FunnelDistribution, CalculationResults } from "@/utils/calculationUtils";
import { SavedPlansWidget } from "@/features/advertising/components/SavedPlansWidget";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface FunnelBudgetSectionProps {
  funnelDistribution: FunnelDistribution;
  validationError: string | null;
  handleFunnelDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  results: CalculationResults;
}

export const FunnelBudgetSection: React.FC<FunnelBudgetSectionProps> = ({
  funnelDistribution,
  validationError,
  handleFunnelDistributionChange,
  results
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Funnel Budget Distribution */}
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="pt-6">
            <FunnelBudgetDistribution 
              totalBudget={results.totalMarketingCost}
              funnelDistribution={funnelDistribution}
              onDistributionChange={handleFunnelDistributionChange}
              validationError={validationError}
            />
          </CardContent>
          <CardFooter className="border-t pt-4 text-sm text-gray-500 flex justify-between items-center">
            <div>تحليلات القمع التسويقي</div>
            <div className="flex items-center gap-2">
              <span>بواسطة</span>
              <img 
                src="/lovable-uploads/kawaser-logo.jpg" 
                alt="كواسر للتسويق الرقمي" 
                className="h-5 w-auto object-contain" 
              />
            </div>
          </CardFooter>
        </Card>
      </div>
      
      {/* Saved Plans Widget */}
      <SavedPlansWidget />
    </div>
  );
};
