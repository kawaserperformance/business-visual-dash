
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator } from "lucide-react";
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

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Calculator className="ml-2" size={20} />
          التوصيات والرؤى
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {insights.map((insight, index) => (
            <li key={index} className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 ml-2"></span>
              <span>{insight}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};
