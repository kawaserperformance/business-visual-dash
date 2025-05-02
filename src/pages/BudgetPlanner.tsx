import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/sonner";
import { 
  ArrowRight, 
  Calculator, 
  ChartPie, 
  Download, 
  HelpCircle,
  Lightbulb, 
  Pencil, 
  Save, 
  Languages
} from "lucide-react";

import { BudgetForm } from "@/features/advertising/components/BudgetForm";
import { DetailedBudgetConfig } from "@/features/advertising/components/DetailedBudgetConfig";
import { BudgetDistributionChart } from "@/features/advertising/components/BudgetDistributionChart";
import { BudgetScenarios } from "@/features/advertising/components/BudgetScenarios";
import { BudgetRow, ResultMetrics, Scenario } from "@/features/advertising/types";
import { ROIProjection } from "@/features/advertising/components/ROIProjection";
import { getBudgetChartData, getInsights } from "@/features/advertising/utils";
import { InfoTooltip } from "@/components/ui/info-tooltip";
import { SavePlanDialog } from "@/features/advertising/components/SavePlanDialog";
import { saveScenario, getAllScenarios, deletePlan } from "@/features/advertising/services/budgetStorage";

export default function BudgetPlanner() {
  // Budget states
  const [totalBudget, setTotalBudget] = useState<number>(300000);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [simulatedBudget, setSimulatedBudget] = useState<number>(totalBudget);
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [currentScenario, setCurrentScenario] = useState<string>("Default");
  const [activeTab, setActiveTab] = useState<string>("budget-config");
  const [totalPercentage, setTotalPercentage] = useState<number>(0);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [planName, setPlanName] = useState<string>("خطة تسويق جديدة");
  const [saveDialogOpen, setSaveDialogOpen] = useState<boolean>(false);
  const navigate = useNavigate();
  
  // Budget rows for detailed allocation
  const [budgetRows, setBudgetRows] = useState<BudgetRow[]>([
    {
      id: "row-1",
      objective: "زيادة الوعي بالعلامة التجارية",
      budget: 50000,
      percentage: 20,
      costPerResult: 10,
      results: 5000,
      cpm: 5,
      impressions: 1000000,
      isActive: true,
    },
    {
      id: "row-2",
      objective: "جذب زوار جدد للموقع",
      budget: 75000,
      percentage: 25,
      costPerResult: 5,
      results: 15000,
      cpm: 7,
      impressions: 1500000,
      isActive: true,
    },
    {
      id: "row-3",
      objective: "تحسين التفاعل على الشبكات الاجتماعية",
      budget: 30000,
      percentage: 10,
      costPerResult: 2,
      results: 15000,
      cpm: 3,
      impressions: 1000000,
      isActive: true,
    },
    {
      id: "row-4",
      objective: "توليد عملاء محتملين",
      budget: 60000,
      percentage: 20,
      costPerResult: 20,
      results: 3000,
      cpm: 10,
      impressions: 600000,
      isActive: true,
    },
    {
      id: "row-5",
      objective: "زيادة المبيعات",
      budget: 85000,
      percentage: 25,
      costPerResult: 50,
      results: 1700,
      cpm: 15,
      impressions: 566667,
      isActive: true,
    },
  ]);

  // Platform configurations for allocation
  const [platforms, setPlatforms] = useState<{
    id: string;
    name: string;
    percentage: number;
    isSelected: boolean;
    funnelStages: {
      tofu: { percentage: number };
      mofu: { percentage: number };
      bofu: { percentage: number };
    };
  }[]>([
    {
      id: "facebook",
      name: "فيسبوك",
      percentage: 25,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 40 },
        mofu: { percentage: 35 },
        bofu: { percentage: 25 },
      },
    },
    {
      id: "google",
      name: "جوجل",
      percentage: 25,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 30 },
        mofu: { percentage: 40 },
        bofu: { percentage: 30 },
      },
    },
    {
      id: "tiktok",
      name: "تيك توك",
      percentage: 20,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 50 },
        mofu: { percentage: 30 },
        bofu: { percentage: 20 },
      },
    },
    {
      id: "linkedin",
      name: "لينكد إن",
      percentage: 15,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 35 },
        mofu: { percentage: 40 },
        bofu: { percentage: 25 },
      },
    },
    {
      id: "x",
      name: "إكس",
      percentage: 15,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 45 },
        mofu: { percentage: 35 },
        bofu: { percentage: 20 },
      },
    },
  ]);

  // Result metrics
  const [totalResults, setTotalResults] = useState<ResultMetrics>({
    expectedSales: 150,
    openDeals: 225,
    sql: 750,
    mql: 2250,
    spendingPercentage: 95,
    conversionValue: 2000,
    sqlConversion: 0.15,
    mqlConversion: 0.25
  });

  // Load saved scenarios on mount
  useEffect(() => {
    const response = getAllScenarios();
    if (response.success && response.data) {
      setScenarios(response.data);
    }
  }, []);

  useEffect(() => {
    calculateTotalPercentage();
  }, [platforms]);

  useEffect(() => {
    calculateResultMetrics();
  }, [budgetRows, totalBudget]);

  const calculateTotalPercentage = () => {
    const total = platforms.reduce(
      (sum, platform) => (platform.isSelected ? sum + platform.percentage : sum),
      0
    );
    setTotalPercentage(total);

    if (total > 100) {
      setValidationError("مجموع النسب المخصصة يتجاوز 100%");
    } else {
      setValidationError(null);
    }
  };

  const calculateResultMetrics = () => {
    const totalResultsValue = budgetRows.reduce((sum, row) => sum + row.results, 0);
    const conversionRate = 0.03; // 3% example conversion rate
    
    setTotalResults({
      expectedSales: Math.round(totalResultsValue * conversionRate),
      openDeals: Math.round(totalResultsValue * conversionRate * 1.5),
      sql: Math.round(totalResultsValue * 0.05),
      mql: Math.round(totalResultsValue * 0.15),
      spendingPercentage: 100,
      conversionValue: Math.round(totalBudget / (totalResultsValue * conversionRate || 1)),
      sqlConversion: 0.15,
      mqlConversion: 0.25
    });
  };

  const updateBudgetRow = (id: string, field: string, value: number | string | boolean) => {
    setBudgetRows((prevRows) =>
      prevRows.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  const toggleBudgetRow = (id: string) => {
    setBudgetRows((prevRows) =>
      prevRows.map((row) =>
        row.id === id ? { ...row, isActive: !row.isActive } : row
      )
    );
  };

  const addBudgetRow = () => {
    const newRow: BudgetRow = {
      id: `row-${Date.now()}`,
      objective: "هدف جديد",
      budget: 10000,
      percentage: 5,
      costPerResult: 10,
      results: 1000,
      cpm: 5,
      impressions: 200000,
      isActive: true,
    };
    setBudgetRows((prevRows) => [...prevRows, newRow]);
  };

  const deleteBudgetRow = (id: string) => {
    setBudgetRows((prevRows) => prevRows.filter((row) => row.id !== id));
  };

  const resetPlan = () => {
    if (window.confirm("هل أنت متأكد من رغبتك في إعادة تعيين الخطة؟")) {
      setBudgetRows([
        {
          id: "row-1",
          objective: "زيادة الوعي بالعلامة التجارية",
          budget: 50000,
          percentage: 20,
          costPerResult: 10,
          results: 5000,
          cpm: 5,
          impressions: 1000000,
          isActive: true,
        },
        {
          id: "row-2",
          objective: "جذب زوار جدد للموقع",
          budget: 75000,
          percentage: 25,
          costPerResult: 5,
          results: 15000,
          cpm: 7,
          impressions: 1500000,
          isActive: true,
        },
        {
          id: "row-3",
          objective: "تحسين التفاعل على الشبكات الاجتماعية",
          budget: 30000,
          percentage: 10,
          costPerResult: 2,
          results: 15000,
          cpm: 3,
          impressions: 1000000,
          isActive: true,
        },
        {
          id: "row-4",
          objective: "توليد عملاء محتملين",
          budget: 60000,
          percentage: 20,
          costPerResult: 20,
          results: 3000,
          cpm: 10,
          impressions: 600000,
          isActive: true,
        },
        {
          id: "row-5",
          objective: "زيادة المبيعات",
          budget: 85000,
          percentage: 25,
          costPerResult: 50,
          results: 1700,
          cpm: 15,
          impressions: 566667,
          isActive: true,
        },
      ]);
      setTotalBudget(300000);
      setSimulatedBudget(300000);
      setPlanName("خطة تسويق جديدة");
      toast.success("تم إعادة تعيين الخطة.");
    }
  };

  const exportPDF = (language: "ar" | "en" = "ar") => {
    // Placeholder for PDF export logic
    toast.success(language === "ar" ? "تم تصدير خطة الميزانية بنجاح كملف PDF" : "Budget plan exported successfully as PDF");
  };

  const getBudgetChartData = () => {
    return budgetRows
      .filter((row) => row.isActive)
      .map((row) => ({
        name: row.objective,
        value: row.budget,
      }));
  };

  const getInsights = () => {
    return [
      "ركز على القنوات التي تحقق أعلى عائد على الاستثمار (ROI).",
      "استثمر أكثر في الإعلانات التي تستهدف جمهورك المثالي.",
      "قم بتحسين تجربة المستخدم على موقعك لزيادة التحويلات.",
      "استخدم أدوات التحليل لقياس أداء حملاتك التسويقية.",
      "لا تتردد في تجربة استراتيجيات جديدة ومبتكرة.",
    ];
  };

  // Save current budget scenario
  const saveBudgetPlan = () => {
    if (totalPercentage !== 100 && activeTab === "platform-allocation") {
      toast.error("يرجى التأكد من أن مجموع النسب يساوي 100% قبل الحفظ.");
      return;
    }

    if (!planName.trim()) {
      toast.error("يرجى إدخال اسم للخطة");
      return;
    }
    
    const newScenario: Scenario = {
      id: Date.now().toString(),
      name: planName,
      budget: totalBudget,
      rows: JSON.parse(JSON.stringify(budgetRows))
    };
    
    const response = saveScenario(newScenario);
    
    if (response.success) {
      // Check if a scenario with this name already exists, and update it if so
      const existingIndex = scenarios.findIndex(s => s.name === planName);
      
      if (existingIndex !== -1) {
        const updatedScenarios = [...scenarios];
        updatedScenarios[existingIndex] = newScenario;
        setScenarios(updatedScenarios);
        toast.success(`تم تحديث خطة "${planName}" بنجاح`);
      } else {
        setScenarios((prev) => [...prev, newScenario]);
        toast.success(`تم حفظ خطة "${planName}" بنجاح`);
      }
      
      setCurrentScenario(planName);
    } else {
      toast.error(response.error || "حدث خطأ أثناء حفظ السيناريو");
    }
  };
  
  // Save and navigate to dashboard
  const saveBudgetPlanAndReturn = () => {
    saveBudgetPlan();
    toast.success("تم حفظ الخطة بنجاح، جاري العودة للوحة التحكم...");
    
    setTimeout(() => {
      navigate("/marketing");
    }, 1500);
  };

  // Load a saved scenario
  const loadScenario = (scenario: Scenario) => {
    setTotalBudget(scenario.budget);
    setBudgetRows(scenario.rows);
    setCurrentScenario(scenario.name);
    setPlanName(scenario.name);
    setSimulatedBudget(scenario.budget);
    toast.success(`تم تحميل سيناريو "${scenario.name}" بنجاح`);
  };

  // Delete a scenario
  const deleteScenario = (id: string) => {
    const response = deletePlan(id);
    
    if (response.success) {
      const isCurrentScenario = scenarios.find(s => (s.id === id || s.name === id))?.name === currentScenario;
      
      setScenarios(scenarios.filter(s => s.id !== id && s.name !== id));
      
      if (isCurrentScenario) {
        setCurrentScenario("Default");
      }
      
      toast.success("تم حذف السيناريو بنجاح");
    } else {
      toast.error(response.error || "حدث خطأ أثناء حذف السيناريو");
    }
  };

  const handlePlatformPercentageChange = (platformId: string, value: number) => {
    const percentage = Math.max(0, Math.min(100, value)); // Clamp between 0-100
    setPlatforms((prevPlatforms) =>
      prevPlatforms.map((platform) =>
        platform.id === platformId ? { ...platform, percentage } : platform
      )
    );
  };

  const handlePlatformSelection = (platformId: string) => {
    setPlatforms((prevPlatforms) =>
      prevPlatforms.map((platform) =>
        platform.id === platformId ? { ...platform, isSelected: !platform.isSelected } : platform
      )
    );
  };

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <BudgetForm
          totalBudget={totalBudget}
          setTotalBudget={setTotalBudget}
          totalPercentage={totalPercentage}
          saveBudgetPlan={() => setSaveDialogOpen(true)}
          resetPlan={resetPlan}
          exportPDF={exportPDF}
          simulatedBudget={simulatedBudget}
          setSimulatedBudget={setSimulatedBudget}
          planName={planName}
          setPlanName={setPlanName}
          scenarios={scenarios}
        />

        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="space-x-2 rtl:space-x-reverse">
            <Button 
              onClick={() => setIsEditing(!isEditing)} 
              variant={isEditing ? "default" : "outline"} 
              className="gap-2"
            >
              <Pencil size={16} />
              {isEditing ? "حفظ التعديلات" : "تعديل الخطة"}
            </Button>
            
            <Button
              onClick={() => navigate("/how-to-use")}
              variant="outline"
              className="gap-2"
            >
              <HelpCircle size={16} />
              دليل الاستخدام
            </Button>
          </div>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full max-w-lg grid-cols-2">
            <TabsTrigger value="budget-config" className="flex gap-2 items-center">
              <Calculator className="h-4 w-4" />
              <span>تكوين الميزانية</span>
            </TabsTrigger>
            <TabsTrigger value="platform-allocation" className="flex gap-2 items-center">
              <ChartPie className="h-4 w-4" />
              <span>توزيع المنصات</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="budget-config" className="space-y-6">
            <Card>
              <DetailedBudgetConfig
                budgetRows={budgetRows}
                updateBudgetRow={updateBudgetRow}
                toggleBudgetRow={toggleBudgetRow}
                addBudgetRow={addBudgetRow}
                deleteBudgetRow={deleteBudgetRow}
                totalBudget={totalBudget}
                setTotalBudget={setTotalBudget}
                isEditing={isEditing}
              />
            </Card>

            <Card>
              <ROIProjection
                budgetData={budgetRows}
                insights={getInsights()}
                totalResults={totalResults}
                totalBudget={totalBudget}
              />
            </Card>
          </TabsContent>

          <TabsContent value="platform-allocation" className="space-y-6">
            <Card>
              <BudgetDistributionChart
                platforms={platforms}
                handlePlatformPercentageChange={handlePlatformPercentageChange}
                handlePlatformSelection={handlePlatformSelection}
                totalPercentage={totalPercentage}
                validationError={validationError}
              />
            </Card>
          </TabsContent>
        </Tabs>
        
        <SavePlanDialog
          open={saveDialogOpen}
          onOpenChange={setSaveDialogOpen}
          planName={planName}
          setPlanName={setPlanName}
          onSave={saveBudgetPlan}
          onSaveAndReturn={saveBudgetPlanAndReturn}
          scenarioExists={scenarios.some(s => s.name === planName && s.name !== currentScenario)}
        />
      </div>
    </DashboardLayout>
  );
}
