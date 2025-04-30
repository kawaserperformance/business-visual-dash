import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { Pencil, Save } from "lucide-react";
import { BudgetRow, ResultMetrics, Scenario } from "@/features/advertising/types";
import { BudgetConfiguration } from "@/features/advertising/components/BudgetConfiguration";
import { BudgetDistributionChart } from "@/features/advertising/components/BudgetDistributionChart";
import { ExpectedResults } from "@/features/advertising/components/ExpectedResults";
import { ROIProjection } from "@/features/advertising/components/ROIProjection";
import { InsightsRecommendations } from "@/features/advertising/components/InsightsRecommendations";
import { SavedScenarios } from "@/features/advertising/components/SavedScenarios";

export default function AdvertisingBudget() {
  const [totalBudget, setTotalBudget] = useState<number>(300000);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [simulatedBudget, setSimulatedBudget] = useState<number>(totalBudget);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [currentScenario, setCurrentScenario] = useState<string>("Default");
  
  const [budgetRows, setBudgetRows] = useState<BudgetRow[]>([
    {
      id: "1",
      objective: "الوعي بالعلامة التجارية",
      budget: 30000,
      percentage: 10,
      costPerResult: 0.01,
      results: 3000000,
      cpm: 4,
      impressions: 7500000,
      isActive: true,
    },
    {
      id: "2",
      objective: "تفاعل",
      budget: 30000,
      percentage: 10,
      costPerResult: 0.01,
      results: 3000000,
      cpm: 5,
      impressions: 6000000,
      isActive: true,
    },
    {
      id: "3",
      objective: "رسائل",
      budget: 120000,
      percentage: 40,
      costPerResult: 15,
      results: 8000,
      cpm: 12,
      impressions: 10000000,
      isActive: true,
    },
    {
      id: "4",
      objective: "Leads",
      budget: 120000,
      percentage: 40,
      costPerResult: 80,
      results: 1500,
      cpm: 5,
      impressions: 24000000,
      isActive: true,
    },
  ]);

  const [totalResults, setTotalResults] = useState<ResultMetrics>({
    expectedSales: 9936000,
    openDeals: 276,
    sql: 1380,
    mql: 2300,
    spendingPercentage: 0.03,
    conversionValue: 36000,
    sqlConversion: 0.2,
    mqlConversion: 0.6,
  });

  // Calculate derived values
  useEffect(() => {
    // Recalculate budget distribution
    let newRows = [...budgetRows];
    let activeTotal = 0;
    let totalImpressions = 0;
    
    // Calculate active budget total
    newRows.forEach(row => {
      if (row.isActive) {
        activeTotal += row.budget;
      }
    });
    
    // Adjust percentages and recalculate results
    newRows = newRows.map(row => {
      if (!row.isActive) return row;
      
      const percentage = activeTotal > 0 ? (row.budget / activeTotal * 100) : 0;
      const results = row.costPerResult > 0 ? row.budget / row.costPerResult : 0;
      const impressions = row.cpm > 0 ? (row.budget / row.cpm) * 1000 : 0;
      
      totalImpressions += impressions;
      
      return {
        ...row,
        percentage: Math.round(percentage),
        results,
        impressions
      };
    });
    
    setBudgetRows(newRows);
    
    // Update total results metrics based on new budget
    const budgetRatio = totalBudget / 300000; // Ratio compared to baseline
    setTotalResults(prev => ({
      ...prev,
      expectedSales: Math.round(9936000 * budgetRatio),
      openDeals: Math.round(276 * budgetRatio),
      sql: Math.round(1380 * budgetRatio),
      mql: Math.round(2300 * budgetRatio),
      spendingPercentage: prev.spendingPercentage
    }));
  }, [totalBudget, budgetRows]);

  // Handle budget change for a specific row
  const handleBudgetChange = (id: string, value: number) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        return { ...row, budget: value };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Handle CPM change
  const handleCPMChange = (id: string, value: number) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        const impressions = value > 0 ? (row.budget / value) * 1000 : 0;
        return { ...row, cpm: value, impressions };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Handle cost per result change
  const handleCostPerResultChange = (id: string, value: number) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        const results = value > 0 ? row.budget / value : 0;
        return { ...row, costPerResult: value, results };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Toggle row active state
  const toggleRowActive = (id: string) => {
    const newRows = budgetRows.map(row => {
      if (row.id === id) {
        return { ...row, isActive: !row.isActive };
      }
      return row;
    });
    setBudgetRows(newRows);
  };

  // Save current scenario
  const saveScenario = () => {
    const scenarioName = prompt("أدخل اسم السيناريو", currentScenario);
    if (!scenarioName) return;
    
    const newScenario = {
      name: scenarioName,
      budget: totalBudget,
      rows: [...budgetRows]
    };
    
    // Check if scenario with this name exists
    const existingIndex = scenarios.findIndex(s => s.name === scenarioName);
    if (existingIndex >= 0) {
      // Replace existing scenario
      const newScenarios = [...scenarios];
      newScenarios[existingIndex] = newScenario;
      setScenarios(newScenarios);
    } else {
      // Add new scenario
      setScenarios([...scenarios, newScenario]);
    }
    
    setCurrentScenario(scenarioName);
    toast.success("تم حفظ السيناريو بنجاح");
  };

  // Load a saved scenario
  const loadScenario = (name: string) => {
    const scenario = scenarios.find(s => s.name === name);
    if (scenario) {
      setTotalBudget(scenario.budget);
      setBudgetRows(scenario.rows);
      setCurrentScenario(name);
      toast.success(`تم تحميل سيناريو "${name}" بنجاح`);
    }
  };

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold tracking-tight">تخطيط الميزانية الإعلانية</h2>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? <Save className="ml-2" size={16} /> : <Pencil className="ml-2" size={16} />}
              {isEditing ? "حفظ التغييرات" : "تعديل الميزانية"}
            </Button>
            <Button variant="outline" onClick={saveScenario}>
              <Save className="ml-2" size={16} />
              حفظ السيناريو
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BudgetConfiguration
            totalBudget={totalBudget}
            setTotalBudget={setTotalBudget}
            simulatedBudget={simulatedBudget}
            setSimulatedBudget={setSimulatedBudget}
            budgetRows={budgetRows}
            handleBudgetChange={handleBudgetChange}
            handleCPMChange={handleCPMChange}
            handleCostPerResultChange={handleCostPerResultChange}
            toggleRowActive={toggleRowActive}
            isEditing={isEditing}
          />
          <BudgetDistributionChart budgetRows={budgetRows} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ExpectedResults totalResults={totalResults} />
          <ROIProjection totalBudget={totalBudget} />
        </div>

        <InsightsRecommendations
          budgetRows={budgetRows}
          totalBudget={totalBudget}
          totalResults={totalResults}
        />

        <SavedScenarios
          scenarios={scenarios}
          currentScenario={currentScenario}
          loadScenario={loadScenario}
        />
      </div>
    </DashboardLayout>
  );
}
