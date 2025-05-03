
import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { Pencil, Save, Download, Languages } from "lucide-react";
import { BudgetRow, ResultMetrics, Scenario } from "@/features/advertising/types";
import { BudgetConfiguration } from "@/features/advertising/components/BudgetConfiguration";
import { BudgetDistributionChart } from "@/features/advertising/components/BudgetDistributionChart";
import { ExpectedResults } from "@/features/advertising/components/ExpectedResults";
import { ROIProjection } from "@/features/advertising/components/ROIProjection";
import { InsightsRecommendations } from "@/features/advertising/components/InsightsRecommendations";
import { BudgetScenarios } from "@/features/advertising/components/BudgetScenarios";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlatformList } from "@/features/advertising/components/PlatformList";
import { ChartsView } from "@/features/advertising/components/ChartsView";
import { StrategiesView } from "@/features/advertising/components/StrategiesView";
import { BudgetPlan, Platform } from "@/features/advertising/types/budget-plan";
import { platformObjectives, platformStrategies, generalStrategyTemplate } from "@/features/advertising/constants";
import { LoadingState } from "@/components/business-info/LoadingState";
import { 
  UnifiedBudgetPlan, 
  scenarioToUnifiedPlan, 
  unifiedPlanToScenario 
} from "@/features/advertising/types/unified-budget";
import { 
  saveUnifiedBudgetPlan, 
  getAllUnifiedBudgetPlans, 
  deleteUnifiedPlan, 
  importExistingPlans 
} from "@/features/advertising/services/unifiedBudgetStorage";

export default function AdvertisingBudget() {
  // General state
  const [loading, setLoading] = useState<boolean>(true);
  const [currentView, setCurrentView] = useState<"objective" | "platform">("objective");
  const [activeTab, setActiveTab] = useState<string>("budget-config");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  
  // Budget state
  const [totalBudget, setTotalBudget] = useState<number>(300000);
  const [simulatedBudget, setSimulatedBudget] = useState<number>(totalBudget);
  const [planName, setPlanName] = useState<string>("خطة تسويق جديدة");
  const [plans, setPlans] = useState<UnifiedBudgetPlan[]>([]);
  const [currentPlanId, setCurrentPlanId] = useState<string | null>(null);
  
  // Objective-based budget state (from BudgetPlanner)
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

  // Platform-based budget state (from AdBudgetAllocation)
  const [platforms, setPlatforms] = useState<Platform[]>([
    {
      id: "facebook",
      name: "فيسبوك",
      percentage: 0,
      isSelected: false,
      budget: 0,
      funnelStages: {
        tofu: { percentage: 40, budget: 0, objective: platformObjectives?.facebook?.tofu || "زيادة الوعي بالعلامة التجارية" },
        mofu: { percentage: 35, budget: 0, objective: platformObjectives?.facebook?.mofu || "زيادة التفاعل" },
        bofu: { percentage: 25, budget: 0, objective: platformObjectives?.facebook?.bofu || "زيادة التحويلات" },
      },
      strategy: platformStrategies?.facebook || [],
    },
    {
      id: "google",
      name: "جوجل",
      percentage: 0,
      isSelected: false,
      budget: 0,
      funnelStages: {
        tofu: { percentage: 30, budget: 0, objective: platformObjectives?.google?.tofu || "زيادة الوعي بالعلامة التجارية" },
        mofu: { percentage: 40, budget: 0, objective: platformObjectives?.google?.mofu || "زيادة التفاعل" },
        bofu: { percentage: 30, budget: 0, objective: platformObjectives?.google?.bofu || "زيادة التحويلات" },
      },
      strategy: platformStrategies?.google || [],
    },
    {
      id: "instagram",
      name: "انستجرام",
      percentage: 0,
      isSelected: false,
      budget: 0,
      funnelStages: {
        tofu: { percentage: 45, budget: 0, objective: platformObjectives?.instagram?.tofu || "زيادة الوعي بالعلامة التجارية" },
        mofu: { percentage: 35, budget: 0, objective: platformObjectives?.instagram?.mofu || "زيادة التفاعل" },
        bofu: { percentage: 20, budget: 0, objective: platformObjectives?.instagram?.bofu || "زيادة التحويلات" },
      },
      strategy: platformStrategies?.instagram || [],
    }
  ]);
  
  // Results & analytics state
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
  
  // Platform allocation state
  const [totalPercentage, setTotalPercentage] = useState<number>(0);
  const [validationError, setValidationError] = useState<string | null>(null);
  
  // Load saved plans and import existing plans on mount
  useEffect(() => {
    const loadPlans = async () => {
      // Import existing plans from both storage formats
      await importExistingPlans();
      
      // Load all unified plans
      const response = getAllUnifiedBudgetPlans();
      if (response.success && response.data) {
        setPlans(response.data);
        
        // If there are plans, load the most recent one
        if (response.data.length > 0) {
          const sortedPlans = [...response.data].sort((a, b) => {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          });
          
          const mostRecentPlan = sortedPlans[0];
          loadPlan(mostRecentPlan);
        }
      }
      
      setLoading(false);
    };
    
    loadPlans();
  }, []);
  
  // Calculate derived values
  useEffect(() => {
    if (currentView === "objective") {
      recalculateBudgetRows();
    } else {
      calculateTotalPercentage();
      distributePlatformBudgets();
    }
  }, [totalBudget, budgetRows, currentView, platforms]);
  
  // Recalculate budget row percentages and results
  const recalculateBudgetRows = () => {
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
    }));
  };
  
  // Calculate total platform percentage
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
  
  // Distribute budget across platforms and funnel stages
  const distributePlatformBudgets = () => {
    const updatedPlatforms = platforms.map((platform) => {
      if (!platform.isSelected) return platform;

      const platformBudget = (platform.percentage / 100) * totalBudget;
      const tofuBudget = (platform.funnelStages.tofu.percentage / 100) * platformBudget;
      const mofuBudget = (platform.funnelStages.mofu.percentage / 100) * platformBudget;
      const bofuBudget = (platform.funnelStages.bofu.percentage / 100) * platformBudget;

      return {
        ...platform,
        budget: platformBudget,
        funnelStages: {
          tofu: { ...platform.funnelStages.tofu, budget: tofuBudget },
          mofu: { ...platform.funnelStages.mofu, budget: mofuBudget },
          bofu: { ...platform.funnelStages.bofu, budget: bofuBudget },
        },
      };
    });

    setPlatforms(updatedPlatforms);
  };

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

  // Add a new budget row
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
    setBudgetRows(prev => [...prev, newRow]);
  };

  // Delete a budget row
  const deleteBudgetRow = (id: string) => {
    setBudgetRows(prev => prev.filter(row => row.id !== id));
  };
  
  // Handle platform selection toggling
  const handlePlatformSelection = (platformId: string) => {
    const updatedPlatforms = platforms.map((platform) => {
      if (platform.id === platformId) {
        return {
          ...platform,
          isSelected: !platform.isSelected,
          // Reset percentage if deselected
          percentage: !platform.isSelected ? platform.percentage : 0,
        };
      }
      return platform;
    });

    setPlatforms(updatedPlatforms);
  };

  // Handle platform percentage change
  const handlePercentageChange = (platformId: string, value: number) => {
    const percentage = Math.max(0, Math.min(100, value)); // Clamp between 0-100
    const updatedPlatforms = platforms.map((platform) => {
      if (platform.id === platformId) {
        return { ...platform, percentage };
      }
      return platform;
    });

    setPlatforms(updatedPlatforms);
  };
  
  // Auto-distribute remaining percentage
  const autoDistribute = () => {
    if (totalPercentage >= 100) {
      toast.error("المجموع يبلغ 100% بالفعل. قم بخفض بعض النسب أولاً.");
      return;
    }

    const selectedPlatforms = platforms.filter((p) => p.isSelected);
    
    if (selectedPlatforms.length === 0) {
      toast.error("يرجى اختيار منصة واحدة على الأقل.");
      return;
    }

    const remaining = 100 - totalPercentage;
    const distributionPerPlatform = remaining / selectedPlatforms.length;

    const updatedPlatforms = platforms.map((platform) => {
      if (platform.isSelected) {
        return {
          ...platform,
          percentage: platform.percentage + distributionPerPlatform,
        };
      }
      return platform;
    });

    setPlatforms(updatedPlatforms);
    toast.success("تم توزيع النسبة المتبقية بالتساوي.");
  };
  
  // Save the current plan
  const savePlan = () => {
    // Validation based on current view
    if (currentView === "platform" && totalPercentage !== 100) {
      toast.error("يرجى التأكد من أن مجموع النسب يساوي 100% قبل الحفظ.");
      return;
    }

    if (!planName.trim()) {
      toast.error("يرجى إدخال اسم للخطة");
      return;
    }
    
    // Create a unified plan object
    const plan: UnifiedBudgetPlan = {
      id: currentPlanId || Date.now().toString(),
      name: planName,
      totalBudget,
      createdAt: new Date(),
      budgetRows,
      platforms,
      isPlatformBased: currentView === "platform",
      generalStrategy: generalStrategyTemplate || []
    };
    
    // Save the plan
    const response = saveUnifiedBudgetPlan(plan);
    
    if (response.success) {
      setCurrentPlanId(plan.id);
      
      // Update the plans list
      const updatedPlans = getAllUnifiedBudgetPlans();
      if (updatedPlans.success && updatedPlans.data) {
        setPlans(updatedPlans.data);
      }
      
      toast.success(`تم حفظ خطة "${planName}" بنجاح`);
    } else {
      toast.error(response.error || "حدث خطأ أثناء حفظ الخطة");
    }
  };
  
  // Load an existing plan
  const loadPlan = (plan: UnifiedBudgetPlan) => {
    setTotalBudget(plan.totalBudget);
    setSimulatedBudget(plan.totalBudget);
    setPlanName(plan.name);
    setCurrentPlanId(plan.id);
    
    // Load rows and platforms
    setBudgetRows(plan.budgetRows);
    setPlatforms(plan.platforms);
    
    // Set the view based on the plan type
    setCurrentView(plan.isPlatformBased ? "platform" : "objective");
    
    toast.success(`تم تحميل خطة "${plan.name}" بنجاح`);
  };
  
  // Delete a plan
  const deletePlan = (id: string) => {
    // Delete the plan
    const response = deleteUnifiedPlan(id);
    
    if (response.success) {
      // Update plans list
      setPlans(plans.filter(p => p.id !== id));
      
      // If the deleted plan was the current one, reset to default
      if (id === currentPlanId) {
        setCurrentPlanId(null);
        setPlanName("خطة تسويق جديدة");
        
        // Reset to default state
        if (currentView === "objective") {
          setBudgetRows([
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
        } else {
          setPlatforms(platforms.map(p => ({
            ...p,
            isSelected: false,
            percentage: 0,
            budget: 0
          })));
        }
      }
      
      toast.success("تم حذف الخطة بنجاح");
    } else {
      toast.error(response.error || "حدث خطأ أثناء حذف الخطة");
    }
  };
  
  // Reset the current plan to default
  const resetPlan = () => {
    if (window.confirm("هل أنت متأكد من رغبتك في إعادة تعيين الخطة؟")) {
      if (currentView === "objective") {
        setBudgetRows([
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
      } else {
        setPlatforms(platforms.map(p => ({
          ...p,
          isSelected: false,
          percentage: 0,
          budget: 0
        })));
      }
      
      setTotalBudget(300000);
      setSimulatedBudget(300000);
      setPlanName("خطة تسويق جديدة");
      setCurrentPlanId(null);
      toast.success("تم إعادة تعيين الخطة.");
    }
  };
  
  // Export plan as PDF
  const exportPDF = (language: "ar" | "en" = "ar") => {
    // Placeholder for PDF export logic
    toast.success(language === "ar" ? "تم تصدير خطة الميزانية بنجاح كملف PDF" : "Budget plan exported successfully as PDF");
  };

  // Convert the current plan to a scenario for components that expect that format
  const getCurrentScenario = (): Scenario => {
    return {
      id: currentPlanId || "default",
      name: planName,
      budget: totalBudget,
      rows: budgetRows
    };
  };
  
  // If still loading, show loading state
  if (loading) {
    return (
      <DashboardLayout>
        <LoadingState message="جاري تحميل خطة الميزانية..." />
      </DashboardLayout>
    );
  }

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
            <Button variant="outline" onClick={savePlan}>
              <Save className="ml-2" size={16} />
              حفظ السيناريو
            </Button>
          </div>
        </div>

        <Tabs value={currentView} onValueChange={(value) => setCurrentView(value as "objective" | "platform")} className="space-y-4">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="objective" className="flex gap-2 items-center">
              نهج الأهداف التسويقية
            </TabsTrigger>
            <TabsTrigger value="platform" className="flex gap-2 items-center">
              نهج المنصات الرقمية
            </TabsTrigger>
          </TabsList>

          <TabsContent value="objective" className="space-y-6">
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
          </TabsContent>
          
          <TabsContent value="platform" className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="grid w-full max-w-lg grid-cols-3">
                <TabsTrigger value="budget-config">
                  الميزانية والتوزيع
                </TabsTrigger>
                <TabsTrigger value="charts">
                  الرسوم البيانية
                </TabsTrigger>
                <TabsTrigger value="strategies">
                  الاستراتيجيات
                </TabsTrigger>
              </TabsList>

              <TabsContent value="budget-config" className="space-y-6">
                <PlatformList
                  platforms={platforms}
                  handlePlatformSelection={handlePlatformSelection}
                  handlePercentageChange={handlePercentageChange}
                  totalPercentage={totalPercentage}
                  validationError={validationError}
                  autoDistribute={autoDistribute}
                  totalBudget={totalBudget}
                  setTotalBudget={setTotalBudget}
                  isEditing={isEditing}
                />
              </TabsContent>

              <TabsContent value="charts" className="space-y-6">
                <ChartsView 
                  platforms={platforms} 
                  totalBudget={totalBudget}
                />
              </TabsContent>

              <TabsContent value="strategies" className="space-y-6">
                <StrategiesView 
                  platforms={platforms.filter(p => p.isSelected)} 
                  generalStrategy={generalStrategyTemplate || []}
                />
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>

        <BudgetScenarios
          scenarios={plans.map(plan => unifiedPlanToScenario(plan))}
          currentScenario={planName}
          loadScenario={(scenario) => {
            const planToLoad = plans.find(p => p.id === scenario.id);
            if (planToLoad) {
              loadPlan(planToLoad);
            }
          }}
          saveCurrentScenario={savePlan}
          deleteScenario={deletePlan}
          planName={planName}
          setPlanName={setPlanName}
        />
      </div>
    </DashboardLayout>
  );
}
