
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, TrendingUp, Target, AlertTriangle, CheckCircle } from "lucide-react";
import { BudgetRow, ResultMetrics } from "../types";
import { getInsights } from "../utils";

interface InsightsRecommendationsProps {
  budgetRows: BudgetRow[];
  totalBudget: number;
  totalResults: ResultMetrics;
}

export const InsightsRecommendations: React.FC<InsightsRecommendationsProps> = ({
  budgetRows,
  totalBudget,
  totalResults
}) => {
  const insights = getInsights(budgetRows, totalBudget, totalResults);

  // Group insights by type
  const strategies = insights.filter(i => i.includes("استراتيج") || i.includes("توزيع") || i.includes("ميزانية"));
  const warnings = insights.filter(i => i.includes("منخفض") || i.includes("مرتفع جداً") || i.includes("خطر"));
  const tips = insights.filter(i => !strategies.includes(i) && !warnings.includes(i));

  const getIconForInsight = (insight: string) => {
    if (insight.includes("منخفض") || insight.includes("خطر")) {
      return <AlertTriangle className="ml-2 text-amber-500" size={20} />;
    } else if (insight.includes("جيد") || insight.includes("مقبول")) {
      return <CheckCircle className="ml-2 text-blue-500" size={20} />;
    } else if (insight.includes("استراتيج") || insight.includes("توزيع")) {
      return <Target className="ml-2 text-purple-500" size={20} />;
    } else {
      return <TrendingUp className="ml-2 text-primary" size={20} />;
    }
  };

  return (
    <Card className="bg-gradient-to-br from-white to-purple-50">
      <CardHeader>
        <CardTitle className="flex items-center text-lg md:text-xl">
          <Lightbulb className="ml-2 text-primary" size={24} />
          التوصيات والرؤى
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {warnings.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-medium text-lg border-b pb-1 border-amber-200">نقاط تحتاج إلى اهتمام</h3>
              <ul className="space-y-2">
                {warnings.map((insight, index) => (
                  <li key={`warning-${index}`} className="flex items-start rounded-lg bg-amber-50 p-3 border border-amber-100">
                    {getIconForInsight(insight)}
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {strategies.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-medium text-lg border-b pb-1 border-blue-200">توصيات استراتيجية</h3>
              <ul className="space-y-2">
                {strategies.map((insight, index) => (
                  <li key={`strategy-${index}`} className="flex items-start rounded-lg bg-blue-50 p-3 border border-blue-100">
                    {getIconForInsight(insight)}
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tips.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-medium text-lg border-b pb-1 border-purple-200">نصائح لتحسين الأداء</h3>
              <ul className="space-y-2">
                {tips.map((insight, index) => (
                  <li key={`tip-${index}`} className="flex items-start rounded-lg bg-purple-50 p-3 border border-purple-100">
                    {getIconForInsight(insight)}
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
