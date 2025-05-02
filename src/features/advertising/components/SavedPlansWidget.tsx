
import React, { useEffect, useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { getAllBudgetPlans, getAllScenarios } from "../services/budgetStorage";
import { Scenario } from "../types";
import { BudgetPlan } from "../types/budget-plan";

// Create a unified type that has all required properties
type SavedPlan = {
  id: string;
  name: string;
  budget?: number;
  totalBudget?: number;
  createdAt?: string;
  platforms?: any;
};

export function SavedPlansWidget() {
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load both types of saved plans
    const budgetPlans = getAllBudgetPlans();
    const scenarios = getAllScenarios();
    
    // Map the plans to our unified type
    const formattedBudgetPlans: SavedPlan[] = (budgetPlans.success && budgetPlans.data) 
      ? budgetPlans.data.map(plan => ({
          id: plan.id,
          name: plan.name,
          budget: plan.totalBudget || 0,
          createdAt: plan.createdAt instanceof Date ? plan.createdAt.toISOString() : (plan.createdAt || new Date().toISOString())
        }))
      : [];
      
    const formattedScenarios: SavedPlan[] = (scenarios.success && scenarios.data)
      ? scenarios.data.map(scenario => ({
          id: scenario.id || '',
          name: scenario.name,
          budget: scenario.budget || 0,
          platforms: scenario.rows ? scenario.rows.filter(row => row.platform) : [],
          createdAt: new Date().toISOString()
        }))
      : [];
    
    // Combine and sort plans
    const allPlans = [...formattedBudgetPlans, ...formattedScenarios];
    
    // Remove duplicates based on ID
    const uniquePlans = allPlans.filter((plan, index, self) => 
      index === self.findIndex(p => p.id === plan.id)
    );
    
    // Sort by most recent
    uniquePlans.sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });
    
    setSavedPlans(uniquePlans.slice(0, 3)); // Show only the 3 most recent plans
  }, []);

  const handleContinueEditing = (planType: string) => {
    if (planType === 'detailed') {
      navigate('/budget-planner');
    } else {
      navigate('/ad-budget-allocation');
    }
  };

  return (
    <Card className="col-span-full md:col-span-1">
      <CardHeader>
        <CardTitle className="text-lg">خطط الميزانية المحفوظة</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {savedPlans.length > 0 ? (
          savedPlans.map((plan) => (
            <div key={plan.id} className="border rounded-md p-4 hover:bg-secondary/5 transition-colors">
              <div className="font-medium">{plan.name}</div>
              <div className="text-sm text-muted-foreground mt-1">
                الميزانية: {(plan.budget || 0).toLocaleString()}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                تاريخ الإنشاء: {plan.createdAt ? new Date(plan.createdAt).toLocaleDateString('ar-SA') : 'غير متوفر'}
              </div>
              <div className="flex justify-end mt-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleContinueEditing('platforms' in plan ? 'basic' : 'detailed')}
                >
                  متابعة التحرير
                </Button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-muted-foreground">
            <p>لا توجد خطط محفوظة</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between pt-2 border-t">
        <Button variant="outline" size="sm" onClick={() => navigate('/ad-budget-allocation')}>
          إنشاء خطة أساسية
        </Button>
        <Button variant="outline" size="sm" onClick={() => navigate('/budget-planner')}>
          إنشاء خطة مفصلة
        </Button>
      </CardFooter>
    </Card>
  );
}
