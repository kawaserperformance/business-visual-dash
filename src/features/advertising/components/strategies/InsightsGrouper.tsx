
import React from "react";
import { BudgetRow, ResultMetrics } from "../../types";
import { getInsights } from "../../utils";
import { InsightSection } from "./InsightSection";

interface InsightsGrouperProps {
  budgetRows: BudgetRow[];
  totalBudget: number;
  totalResults: ResultMetrics;
}

export const InsightsGrouper: React.FC<InsightsGrouperProps> = ({
  budgetRows,
  totalBudget,
  totalResults
}) => {
  const insights = getInsights(budgetRows, totalBudget, totalResults);

  // Group insights by type
  const warnings = insights.filter(i => i.includes("منخفض") || i.includes("مرتفع جداً") || i.includes("خطر"));
  const strategies = insights.filter(i => i.includes("استراتيج") || i.includes("توزيع") || i.includes("ميزانية"));
  const tips = insights.filter(i => !strategies.includes(i) && !warnings.includes(i));

  return (
    <div className="space-y-6">
      <InsightSection 
        title="نقاط تحتاج إلى اهتمام" 
        insights={warnings} 
        variant="warning" 
      />
      
      <InsightSection 
        title="توصيات استراتيجية" 
        insights={strategies} 
        variant="strategy" 
      />
      
      <InsightSection 
        title="نصائح لتحسين الأداء" 
        insights={tips} 
        variant="tip" 
      />
    </div>
  );
};
