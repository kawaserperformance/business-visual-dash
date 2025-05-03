
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FunnelBudgetDistribution } from "@/features/advertising/components/FunnelBudgetDistribution";
import { FunnelDistribution, BusinessMetricsResults } from "@/utils/calculationUtils";
import { formatCurrency } from "@/utils/calculationUtils";
import { SavedPlansWidget } from "@/features/advertising/components/SavedPlansWidget";

interface FunnelBudgetSectionProps {
  funnelDistribution: FunnelDistribution;
  validationError: string | null;
  handleFunnelDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  results: BusinessMetricsResults;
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
        <FunnelBudgetDistribution 
          totalBudget={results.totalMarketingCost}
          funnelDistribution={funnelDistribution}
          onDistributionChange={handleFunnelDistributionChange}
          validationError={validationError}
        />
      </div>
      
      {/* Saved Plans Widget */}
      <SavedPlansWidget />
    </div>
  );
};
