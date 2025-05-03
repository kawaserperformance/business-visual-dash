import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/sonner";
import { Calculator, Lightbulb, PieChart as PieChartIcon } from "lucide-react";
import { BudgetPlan, BudgetRowWithPlatform, Platform } from "@/features/advertising/types/budget-plan";
import { BudgetForm } from "@/features/advertising/components/BudgetForm";
import { PlatformList } from "@/features/advertising/components/PlatformList";
import { ChartsView } from "@/features/advertising/components/ChartsView";
import { StrategiesView } from "@/features/advertising/components/StrategiesView";
import { platformObjectives, platformStrategies, generalStrategyTemplate } from "@/features/advertising/constants";
import { exportToPDF } from "@/features/advertising/utils/pdfExport";
import { ResultMetrics } from "@/features/advertising/types";
import { saveBudgetPlan as saveBudgetPlanToStorage, getAllBudgetPlans, getCurrentPlan, deletePlan } from "@/features/advertising/services/budgetStorage";

export default function AdBudgetAllocation() {
  const [totalBudget, setTotalBudget] = useState<number>(10000);
  const [simulatedBudget, setSimulatedBudget] = useState<number>(10000);
  const [planName, setPlanName] = useState<string>("خطة تسويق جديدة");
  const [budgetPlan, setBudgetPlan] = useState<BudgetPlan>({
    id: "1",
    name: "خطة تسويق جديدة",
    totalBudget: 10000,
    platforms: [
      {
        id: "facebook",
        name: "فيسبوك",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 40, budget: 0, objective: platformObjectives.facebook.tofu },
          mofu: { percentage: 35, budget: 0, objective: platformObjectives.facebook.mofu },
          bofu: { percentage: 25, budget: 0, objective: platformObjectives.facebook.bofu },
        },
        strategy: platformStrategies.facebook,
      },
      {
        id: "google",
        name: "جوجل",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 30, budget: 0, objective: platformObjectives.google.tofu },
          mofu: { percentage: 40, budget: 0, objective: platformObjectives.google.mofu },
          bofu: { percentage: 30, budget: 0, objective: platformObjectives.google.bofu },
        },
        strategy: platformStrategies.google,
      },
      {
        id: "tiktok",
        name: "تيك توك",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 50, budget: 0, objective: platformObjectives.tiktok.tofu },
          mofu: { percentage: 30, budget: 0, objective: platformObjectives.tiktok.mofu },
          bofu: { percentage: 20, budget: 0, objective: platformObjectives.tiktok.bofu },
        },
        strategy: platformStrategies.tiktok,
      },
      {
        id: "linkedin",
        name: "لينكد إن",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 35, budget: 0, objective: platformObjectives.linkedin.tofu },
          mofu: { percentage: 40, budget: 0, objective: platformObjectives.linkedin.mofu },
          bofu: { percentage: 25, budget: 0, objective: platformObjectives.linkedin.bofu },
        },
        strategy: platformStrategies.linkedin,
      },
      {
        id: "x",
        name: "إكس",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 45, budget: 0, objective: platformObjectives.x.tofu },
          mofu: { percentage: 35, budget: 0, objective: platformObjectives.x.mofu },
          bofu: { percentage: 20, budget: 0, objective: platformObjectives.x.bofu },
        },
        strategy: platformStrategies.x,
      },
      {
        id: "instagram",
        name: "انستجرام",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 45, budget: 0, objective: platformObjectives.instagram.tofu },
          mofu: { percentage: 35, budget: 0, objective: platformObjectives.instagram.mofu },
          bofu: { percentage: 20, budget: 0, objective: platformObjectives.instagram.bofu },
        },
        strategy: platformStrategies.instagram,
      },
      {
        id: "youtube",
        name: "يوتيوب",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 35, budget: 0, objective: platformObjectives.youtube.tofu },
          mofu: { percentage: 45, budget: 0, objective: platformObjectives.youtube.mofu },
          bofu: { percentage: 20, budget: 0, objective: platformObjectives.youtube.bofu },
        },
        strategy: platformStrategies.youtube,
      },
      {
        id: "snapchat",
        name: "سناب شات",
        percentage: 0,
        isSelected: false,
        budget: 0,
        funnelStages: {
          tofu: { percentage: 60, budget: 0, objective: platformObjectives.snapchat.tofu },
          mofu: { percentage: 30, budget: 0, objective: platformObjectives.snapchat.mofu },
          bofu: { percentage: 10, budget: 0, objective: platformObjectives.snapchat.bofu },
        },
        strategy: platformStrategies.snapchat,
      },
    ],
    createdAt: new Date(),
    generalStrategy: generalStrategyTemplate,
  });
  const [savedPlans, setSavedPlans] = useState<BudgetPlan[]>([]);
  const [totalPercentage, setTotalPercentage] = useState<number>(0);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("budget");
  const navigate = useNavigate();

  // Platform allocation state
  const [totalPercentage, setTotalPercentage] = useState<number>(0);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(true); // Add missing state for editing mode

  // Load saved plans on mount
  useEffect(() => {
    const response = getAllBudgetPlans();
    if (response.success && response.data) {
      setSavedPlans(response.data);
    }
    
    // Load current plan if exists
    const currentPlanResponse = getCurrentPlan();
    if (currentPlanResponse.success && currentPlanResponse.data) {
      setBudgetPlan(currentPlanResponse.data);
      setTotalBudget(currentPlanResponse.data.totalBudget);
      setSimulatedBudget(currentPlanResponse.data.totalBudget);
      setPlanName(currentPlanResponse.data.name);
    }
  }, []);

  // Calculate total percentage and budget distribution
  useEffect(() => {
    calculateTotalPercentage();
    distributeBudget();
  }, [budgetPlan.platforms, totalBudget]);

  // Calculate the total percentage allocated
  const calculateTotalPercentage = () => {
    const total = budgetPlan.platforms.reduce(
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
  const distributeBudget = () => {
    const updatedPlatforms = budgetPlan.platforms.map((platform) => {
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

    setBudgetPlan((prev) => ({ ...prev, platforms: updatedPlatforms }));
  };

  // Handle platform selection
  const handlePlatformSelection = (platformId: string) => {
    const updatedPlatforms = budgetPlan.platforms.map((platform) => {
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

    setBudgetPlan((prev) => ({ ...prev, platforms: updatedPlatforms }));
  };

  // Handle percentage change for a platform
  const handlePercentageChange = (platformId: string, value: number) => {
    const percentage = Math.max(0, Math.min(100, value)); // Clamp between 0-100
    const updatedPlatforms = budgetPlan.platforms.map((platform) => {
      if (platform.id === platformId) {
        return { ...platform, percentage };
      }
      return platform;
    });

    setBudgetPlan((prev) => ({ ...prev, platforms: updatedPlatforms }));
  };

  // Handle funnel stage percentage change
  const handleFunnelPercentageChange = (
    platformId: string,
    stage: "tofu" | "mofu" | "bofu",
    value: number
  ) => {
    const percentage = Math.max(0, Math.min(100, value)); // Clamp between 0-100
    const platform = budgetPlan.platforms.find((p) => p.id === platformId);
    
    if (!platform) return;
    
    // Adjust other stages to maintain 100% total
    let remaining = 100 - percentage;
    const otherStages = ["tofu", "mofu", "bofu"].filter((s) => s !== stage) as ("tofu" | "mofu" | "bofu")[];
    const currentTotal = otherStages.reduce((sum, s) => sum + platform.funnelStages[s].percentage, 0);
    
    if (currentTotal === 0) {
      // If other stages are 0, distribute evenly
      remaining = remaining / otherStages.length;
      
      const updatedPlatforms = budgetPlan.platforms.map((p) => {
        if (p.id === platformId) {
          return {
            ...p,
            funnelStages: {
              ...p.funnelStages,
              [stage]: { ...p.funnelStages[stage], percentage },
              [otherStages[0]]: { ...p.funnelStages[otherStages[0]], percentage: remaining },
              [otherStages[1]]: { ...p.funnelStages[otherStages[1]], percentage: remaining },
            },
          };
        }
        return p;
      });
      
      setBudgetPlan((prev) => ({ ...prev, platforms: updatedPlatforms }));
    } else {
      // Proportionally adjust other stages
      const ratio = remaining / currentTotal;
      
      const updatedPlatforms = budgetPlan.platforms.map((p) => {
        if (p.id === platformId) {
          const updatedFunnelStages = { ...p.funnelStages };
          updatedFunnelStages[stage] = { ...updatedFunnelStages[stage], percentage };
          
          otherStages.forEach((s) => {
            updatedFunnelStages[s] = {
              ...updatedFunnelStages[s],
              percentage: Math.round(updatedFunnelStages[s].percentage * ratio),
            };
          });
          
          // Ensure total is exactly 100%
          let adjustedTotal = updatedFunnelStages.tofu.percentage + 
                              updatedFunnelStages.mofu.percentage + 
                              updatedFunnelStages.bofu.percentage;
          
          if (adjustedTotal !== 100) {
            // Adjust last stage to make total exactly 100%
            const difference = 100 - adjustedTotal;
            const lastStage = otherStages[1];
            updatedFunnelStages[lastStage].percentage += difference;
          }
          
          return { ...p, funnelStages: updatedFunnelStages };
        }
        return p;
      });
      
      setBudgetPlan((prev) => ({ ...prev, platforms: updatedPlatforms }));
    }
  };

  // Auto-distribute remaining percentage
  const autoDistribute = () => {
    if (totalPercentage >= 100) {
      toast.error("المجموع يبلغ 100% بالفعل. قم بخفض بعض النسب أولاً.");
      return;
    }

    const selectedPlatforms = budgetPlan.platforms.filter((p) => p.isSelected);
    
    if (selectedPlatforms.length === 0) {
      toast.error("يرجى اختيار منصة واحدة على الأقل.");
      return;
    }

    const remaining = 100 - totalPercentage;
    const distributionPerPlatform = remaining / selectedPlatforms.length;

    const updatedPlatforms = budgetPlan.platforms.map((platform) => {
      if (platform.isSelected) {
        return {
          ...platform,
          percentage: platform.percentage + distributionPerPlatform,
        };
      }
      return platform;
    });

    setBudgetPlan((prev) => ({ ...prev, platforms: updatedPlatforms }));
    toast.success("تم توزيع النسبة المتبقية بالتساوي.");
  };

  // Save the current budget plan
  const saveBudgetPlan = () => {
    if (totalPercentage !== 100) {
      toast.error("يرجى التأكد من أن مجموع النسب يساوي 100% قبل الحفظ.");
      return;
    }

    const updatedBudgetPlan: BudgetPlan = {
      ...budgetPlan,
      id: budgetPlan.id || Date.now().toString(),
      name: planName,
      totalBudget: totalBudget,
      createdAt: new Date(),
    };
    
    const response = saveBudgetPlanToStorage(updatedBudgetPlan);
    
    if (response.success) {
      setBudgetPlan(updatedBudgetPlan);
      
      // Update saved plans list
      const plansResponse = getAllBudgetPlans();
      if (plansResponse.success && plansResponse.data) {
        setSavedPlans(plansResponse.data);
      }
      
      toast.success(`تم حفظ خطة "${planName}" بنجاح.`);
    } else {
      toast.error(response.error || "حدث خطأ أثناء حفظ الخطة. يرجى المحاولة مرة أخرى.");
    }
  };

  // Reset the plan
  const resetPlan = () => {
    if (window.confirm("هل أنت متأكد من رغبتك في إعادة تعيين الخطة؟")) {
      setBudgetPlan({
        ...budgetPlan,
        platforms: budgetPlan.platforms.map((platform) => ({
          ...platform,
          isSelected: false,
          percentage: 0,
          budget: 0,
          funnelStages: {
            tofu: { ...platform.funnelStages.tofu, budget: 0 },
            mofu: { ...platform.funnelStages.mofu, budget: 0 },
            bofu: { ...platform.funnelStages.bofu, budget: 0 },
          },
        })),
      });
      toast.success("تم إعادة تعيين الخطة.");
    }
  };

  // Export plan as PDF with language selection
  const exportPDF = (language: "ar" | "en" = "ar") => {
    if (totalPercentage !== 100) {
      toast.error("يرجى التأكد من أن مجموع النسب يساوي 100% قبل التصدير.");
      return;
    }

    // Convert budget rows to BudgetRow type
    const budgetRows = budgetPlan.platforms
      .filter(p => p.isSelected)
      .flatMap(platform => {
        const rows: BudgetRowWithPlatform[] = [];
        
        // TOFU
        rows.push({
          id: `${platform.id}-tofu`,
          objective: platform.funnelStages.tofu.objective,
          budget: platform.funnelStages.tofu.budget,
          percentage: platform.funnelStages.tofu.percentage,
          costPerResult: platform.funnelStages.tofu.budget / 100, // Example calculation
          results: platform.funnelStages.tofu.budget / 10, // Example calculation
          cpm: 5, // Example value
          impressions: platform.funnelStages.tofu.budget * 200, // Example calculation
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "tofu"
        });
        
        // MOFU
        rows.push({
          id: `${platform.id}-mofu`,
          objective: platform.funnelStages.mofu.objective,
          budget: platform.funnelStages.mofu.budget,
          percentage: platform.funnelStages.mofu.percentage,
          costPerResult: platform.funnelStages.mofu.budget / 80, // Example calculation
          results: platform.funnelStages.mofu.budget / 15, // Example calculation
          cpm: 7, // Example value
          impressions: platform.funnelStages.mofu.budget * 150, // Example calculation
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "mofu"
        });
        
        // BOFU
        rows.push({
          id: `${platform.id}-bofu`,
          objective: platform.funnelStages.bofu.objective,
          budget: platform.funnelStages.bofu.budget,
          percentage: platform.funnelStages.bofu.percentage,
          costPerResult: platform.funnelStages.bofu.budget / 50, // Example calculation
          results: platform.funnelStages.bofu.budget / 25, // Example calculation
          cpm: 10, // Example value
          impressions: platform.funnelStages.bofu.budget * 100, // Example calculation
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "bofu"
        });
        
        return rows;
      });
    
    // Calculate result metrics based on budget allocation
    const resultMetrics = calculateResultMetrics(budgetRows);
    
    // Generate insights
    const insights = budgetPlan.generalStrategy.slice(0, 5); // Use some of the general strategies as insights
    
    // Create scenario object
    const scenario = {
      name: budgetPlan.name,
      budget: budgetPlan.totalBudget,
      rows: budgetRows
    };
    
    // Export to PDF in selected language
    exportToPDF(scenario, budgetRows, resultMetrics, insights, language);
    toast.success(language === "ar" ? "تم تصدير خطة الميزانية بنجاح كملف PDF" : "Budget plan exported successfully as PDF");
  };

  // Prepare data for the platform budget chart
  const getPlatformChartData = () => {
    return budgetPlan.platforms
      .filter((platform) => platform.isSelected && platform.percentage > 0)
      .map((platform) => ({
        name: platform.name,
        value: platform.budget,
      }));
  };

  // Prepare data for the funnel stage chart
  const getFunnelChartData = () => {
    const selectedPlatforms = budgetPlan.platforms.filter(
      (platform) => platform.isSelected && platform.percentage > 0
    );
    
    return [
      {
        name: "TOFU",
        label: "الوعي والوصول",
        value: selectedPlatforms.reduce(
          (sum, platform) => sum + platform.funnelStages.tofu.budget,
          0
        ),
      },
      {
        name: "MOFU",
        label: "الاهتمام والتفكير",
        value: selectedPlatforms.reduce(
          (sum, platform) => sum + platform.funnelStages.mofu.budget,
          0
        ),
      },
      {
        name: "BOFU",
        label: "التحويل والشراء",
        value: selectedPlatforms.reduce(
          (sum, platform) => sum + platform.funnelStages.bofu.budget,
          0
        ),
      },
    ];
  };

  // Get platform comparison data for bar chart
  const getPlatformComparisonData = () => {
    return budgetPlan.platforms
      .filter((platform) => platform.isSelected && platform.percentage > 0)
      .map((platform) => ({
        name: platform.name,
        TOFU: platform.funnelStages.tofu.budget,
        MOFU: platform.funnelStages.mofu.budget,
        BOFU: platform.funnelStages.bofu.budget,
      }));
  };

  // Calculate result metrics based on budget allocation
  const calculateResultMetrics = (budgetRows: BudgetRowWithPlatform[]): ResultMetrics => {
    const totalResults = budgetRows.reduce((sum, row) => sum + row.results, 0);
    const conversionRate = 0.03; // 3% example conversion rate
    
    return {
      expectedSales: Math.round(totalResults * conversionRate),
      openDeals: Math.round(totalResults * conversionRate * 1.5),
      sql: Math.round(totalResults * 0.05),
      mql: Math.round(totalResults * 0.15),
      spendingPercentage: 100,
      conversionValue: Math.round(totalBudget / (totalResults * conversionRate || 1)),
      sqlConversion: 0.15,
      mqlConversion: 0.25
    };
  };

  // Prepare sample budget rows and result metrics for components
  const getInsightsData = () => {
    // Convert budget rows to the format expected by InsightsRecommendations
    const budgetRows = budgetPlan.platforms
      .filter(p => p.isSelected)
      .flatMap(platform => {
        const rows: BudgetRowWithPlatform[] = [];
        
        // TOFU
        rows.push({
          id: `${platform.id}-tofu`,
          objective: platform.funnelStages.tofu.objective,
          budget: platform.funnelStages.tofu.budget,
          percentage: platform.funnelStages.tofu.percentage,
          costPerResult: platform.funnelStages.tofu.budget / 100, // Example calculation
          results: platform.funnelStages.tofu.budget / 10, // Example calculation
          cpm: 5, // Example value
          impressions: platform.funnelStages.tofu.budget * 200, // Example calculation
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "tofu"
        });
        
        // MOFU
        rows.push({
          id: `${platform.id}-mofu`,
          objective: platform.funnelStages.mofu.objective,
          budget: platform.funnelStages.mofu.budget,
          percentage: platform.funnelStages.mofu.percentage,
          costPerResult: platform.funnelStages.mofu.budget / 80, // Example calculation
          results: platform.funnelStages.mofu.budget / 15, // Example calculation
          cpm: 7, // Example value
          impressions: platform.funnelStages.mofu.budget * 150, // Example calculation
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "mofu"
        });
        
        // BOFU
        rows.push({
          id: `${platform.id}-bofu`,
          objective: platform.funnelStages.bofu.objective,
          budget: platform.funnelStages.bofu.budget,
          percentage: platform.funnelStages.bofu.percentage,
          costPerResult: platform.funnelStages.bofu.budget / 50, // Example calculation
          results: platform.funnelStages.bofu.budget / 25, // Example calculation
          cpm: 10, // Example value
          impressions: platform.funnelStages.bofu.budget * 100, // Example calculation
          isActive: true,
          platform: platform.id,
          platformName: platform.name,
          funnelStage: "bofu"
        });
        
        return rows;
      });
    
    // Calculate result metrics
    const resultMetrics = calculateResultMetrics(budgetRows);
    
    return { budgetRows, resultMetrics };
  };

  // Main component render
  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <BudgetForm
          totalBudget={totalBudget}
          setTotalBudget={setTotalBudget}
          totalPercentage={totalPercentage}
          saveBudgetPlan={saveBudgetPlan}
          resetPlan={resetPlan}
          exportPDF={exportPDF}
          simulatedBudget={simulatedBudget}
          setSimulatedBudget={setSimulatedBudget}
          planName={planName}
          setPlanName={setPlanName}
          scenarios={savedPlans}
        />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="budget" className="flex gap-2 items-center">
              <Calculator className="h-4 w-4" />
              <span>الميزانية والتوزيع</span>
            </TabsTrigger>
            <TabsTrigger value="charts" className="flex gap-2 items-center">
              <PieChartIcon className="h-4 w-4" />
              <span>الرسوم البيانية</span>
            </TabsTrigger>
            <TabsTrigger value="strategies" className="flex gap-2 items-center">
              <Lightbulb className="h-4 w-4" />
              <span>الاستراتيجيات</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="budget" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <PlatformList
                  platforms={budgetPlan.platforms}
                  handlePlatformSelection={handlePlatformSelection}
                  handlePercentageChange={handlePercentageChange}
                  totalPercentage={totalPercentage}
                  validationError={validationError}
                  autoDistribute={autoDistribute}
                  totalBudget={totalBudget}
                  setTotalBudget={setTotalBudget}
                  isEditing={isEditing}
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="charts" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <ChartsView
                  platforms={budgetPlan.platforms.filter(p => p.isSelected)}
                  totalBudget={totalBudget}
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="strategies" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <StrategiesView
                  platforms={budgetPlan.platforms.filter(p => p.isSelected)}
                  generalStrategy={budgetPlan.generalStrategy}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
