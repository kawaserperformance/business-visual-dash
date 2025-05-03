
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BudgetPlan } from "../types/budget-plan";
import { formatCurrency } from "@/utils/calculationUtils";

interface SavedPlansWidgetProps {
  plans?: BudgetPlan[];
  currentPlanId?: string;
  onLoadPlan?: (planId: string) => void;
}

export const SavedPlansWidget: React.FC<SavedPlansWidgetProps> = ({
  plans = [],
  currentPlanId,
  onLoadPlan
}) => {
  const hasPlans = plans && plans.length > 0;

  if (!hasPlans) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>الخطط المحفوظة</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">لا توجد خطط محفوظة بعد.</p>
          <p className="text-sm mt-2">قم بحفظ توزيع الميزانية الحالي كخطة جديدة.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>الخطط المحفوظة</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer ${
                plan.id === currentPlanId ? "border-primary bg-primary/10" : ""
              }`}
              onClick={() => onLoadPlan && onLoadPlan(plan.id)}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-medium">{plan.name}</h3>
                <div className="text-sm text-muted-foreground">
                  {formatCurrency(plan.totalBudget)}
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                {new Date(plan.createdAt).toLocaleDateString("ar-SA")}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
