
import React from "react";
import { MarketingCostsChart } from "@/components/dashboard/MarketingCostsChart";
import { RecommendationsCard } from "@/components/dashboard/RecommendationsCard";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useMarketingData } from "@/features/marketing/hooks/useMarketingData";
import { MarketingMetricsOverview } from "@/features/marketing/components/MarketingMetricsOverview";
import { FunnelBudgetSection } from "@/features/marketing/components/FunnelBudgetSection";
import { MarketingAnalysisCard } from "@/features/marketing/components/MarketingAnalysisCard";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export default function Marketing() {
  const navigate = useNavigate();
  const { 
    funnelDistribution, 
    results, 
    marketingCostData, 
    handleFunnelDistributionChange, 
    validationError,
    businessParams
  } = useMarketingData();

  return (
    <BusinessProvider>
      <DashboardLayout>
        <div dir="rtl" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold tracking-tight">تحليل التسويق</h2>
            <div className="space-x-2 rtl:space-x-reverse">
              <Button onClick={() => navigate("/ad-budget-allocation")} variant="outline">
                تخطيط ميزانية الإعلانات
              </Button>
              <Button onClick={() => navigate("/budget-planner")} variant="default">
                التخطيط التفصيلي للميزانية
              </Button>
            </div>
          </div>
          
          {/* Marketing metrics overview */}
          <MarketingMetricsOverview results={results} />

          {/* Funnel Budget Section */}
          <FunnelBudgetSection 
            funnelDistribution={funnelDistribution}
            validationError={validationError}
            handleFunnelDistributionChange={handleFunnelDistributionChange}
            results={results}
          />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Marketing Costs Chart */}
            <MarketingCostsChart data={marketingCostData} />
            
            {/* Marketing Analysis Card */}
            <MarketingAnalysisCard 
              funnelDistribution={funnelDistribution}
              results={results}
            />
          </div>

          {/* Recommendations */}
          <RecommendationsCard
            businessParams={businessParams}
            results={results}
          />
        </div>
      </DashboardLayout>
    </BusinessProvider>
  );
}
