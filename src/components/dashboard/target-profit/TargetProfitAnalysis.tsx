
import React, { useState, useMemo, memo, useCallback } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { TargetProfitForm } from "./TargetProfitForm";
import { TargetProfitSummary } from "./TargetProfitSummary";
import { TargetGrowthAnalysis } from "./TargetGrowthAnalysis";

interface TargetProfitAnalysisProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  updateBusinessParams: ((params: Partial<BusinessParams>) => void) | null;
  readOnly?: boolean;
  isUsingStoredData?: boolean;
}

function TargetProfitAnalysisComponent({ 
  businessParams, 
  results, 
  updateBusinessParams, 
  readOnly = false,
  isUsingStoredData = false
}: TargetProfitAnalysisProps) {
  // Default target profit calculation
  const defaultTargetProfit = useMemo(() => 
    businessParams.targetProfit || Math.round(results.monthlyProfit * 1.2)
  , [businessParams.targetProfit, results.monthlyProfit]);
  
  const [targetProfit, setTargetProfit] = useState<number>(defaultTargetProfit);
  
  // Calculate fixed costs
  const fixedCosts = useMemo(() => {
    return businessParams.monthlyFixedCost + results.fixedMarketingCost;
  }, [businessParams.monthlyFixedCost, results.fixedMarketingCost]);
  
  // Target profit calculations
  const targetProfitMetrics = useMemo(() => {
    const contributionMargin = results.contributionMarginPerUnit || 1;
    
    const targetProfitUnits = (fixedCosts + targetProfit) / contributionMargin;
    const targetProfitRevenue = targetProfitUnits * results.sellingPrice;
    
    const currentUnits = businessParams.monthlyUnits || 1;
    const unitsIncrease = targetProfitUnits - currentUnits;
    const percentageIncrease = (unitsIncrease / currentUnits) * 100;
    
    return {
      targetProfitUnits,
      targetProfitRevenue,
      unitsIncrease,
      percentageIncrease
    };
  }, [businessParams.monthlyUnits, fixedCosts, results.contributionMarginPerUnit, results.sellingPrice, targetProfit]);
  
  // Handle target profit change
  const handleTargetProfitChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    setTargetProfit(isNaN(value) ? 0 : value);
  }, []);
  
  // Apply target profit to business params
  const handleApplyTargetProfit = useCallback(() => {
    if (updateBusinessParams) {
      updateBusinessParams({ targetProfit });
    }
  }, [updateBusinessParams, targetProfit]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>تحليل الربح المستهدف</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className={`${readOnly ? "md:col-span-5" : "md:col-span-2"}`}>
            <div className="flex flex-col space-y-4">
              {!readOnly && (
                <TargetProfitForm 
                  targetProfit={targetProfit}
                  onTargetProfitChange={handleTargetProfitChange}
                  onApplyTargetProfit={handleApplyTargetProfit}
                />
              )}

              <TargetProfitSummary 
                targetProfit={targetProfit}
                targetProfitUnits={targetProfitMetrics.targetProfitUnits}
                targetProfitRevenue={targetProfitMetrics.targetProfitRevenue}
              />
            </div>
          </div>

          <div className="md:col-span-3 bg-muted/30 rounded-lg p-4">
            <TargetGrowthAnalysis 
              businessParams={businessParams}
              results={results}
              targetProfitMetrics={targetProfitMetrics}
              fixedCosts={fixedCosts}
              isUsingStoredData={isUsingStoredData}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Prevent unnecessary re-renders with memo
export const TargetProfitAnalysis = memo(TargetProfitAnalysisComponent);
