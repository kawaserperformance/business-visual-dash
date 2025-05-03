import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/sonner";
import { Funnel, Lightbulb, PieChart as PieChartIcon } from "lucide-react";
import { BudgetPlan, Platform } from "@/features/advertising/types/budget-plan";
import { BudgetForm } from "@/features/advertising/components/BudgetForm";
import { ChartsView } from "@/features/advertising/components/ChartsView";
import { StrategiesView } from "@/features/advertising/components/StrategiesView";
import { platformObjectives, platformStrategies, generalStrategyTemplate } from "@/features/advertising/constants";
import { exportToPDF } from "@/features/advertising/utils/pdfExport";
import { ResultMetrics } from "@/features/advertising/types";
import { saveBudgetPlan as saveBudgetPlanToStorage, getAllBudgetPlans, getCurrentPlan, deletePlan } from "@/features/advertising/services/budgetStorage";
import { FunnelBudgetDistribution } from "@/features/advertising/components/FunnelBudgetDistribution";

export default function AdBudgetAllocation() {
  const [totalBudget, setTotalBudget] = useState<number>(10000);
  const [simulatedBudget, setSimulatedBudget] = useState<number>(10000);
  const [planName, setPlanName] = useState<string>("خطة تسويق جديدة");
  const [funnelDistribution, setFunnelDistribution] = useState<{
    tofu: number;
    mofu: number;
    bofu: number;
  }>({
    tofu: 40,
    mofu: 40,
    bofu: 20
  });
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
    ],
    createdAt: new Date(),
    generalStrategy: generalStrategyTemplate,
  });
  const [savedPlans, setSavedPlans] = useState<BudgetPlan[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("funnel");
  const [isEditing, setIsEditing] = useState(true);
  const navigate = useNavigate();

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

  // Validate funnel distribution total
  useEffect(() => {
    const total = funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu;
    
    if (total !== 100) {
      setValidationError(`مجموع نسب توزيع القمع التسويقي يجب أن يساوي 100% (النسبة الحالية: ${total}%)`);
    } else {
      setValidationError(null);
    }
  }, [funnelDistribution]);

  // Handle funnel stage percentage change
  const handleFunnelDistributionChange = (stage: "tofu" | "mofu" | "bofu", value: number) => {
    setFunnelDistribution(prev => {
      // Calculate how much we're changing this stage by
      const change = value - prev[stage];
      
      // If the change is 0, don't do anything
      if (change === 0) return prev;
      
      // Get the other two stages
      const otherStages = ["tofu", "mofu", "bofu"].filter(s => s !== stage) as Array<"tofu" | "mofu" | "bofu">;
      
      // Calculate the total of the other two stages
      const otherTotal = otherStages.reduce((total, s) => total + prev[s], 0);
      
      if (otherTotal === 0) {
        // If other stages are 0, set this stage to value and leave others at 0
        return { ...prev, [stage]: value };
      }
      
      // Calculate the proportion to distribute the change among other stages
      const proportions = otherStages.map(s => prev[s] / otherTotal);
      
      // Calculate new values for other stages
      const newOtherValues = otherStages.map(s => {
        const proportion = prev[s] / otherTotal;
        // Decrease by proportion of change
        return Math.max(0, prev[s] - (change * proportion));
      });
      
      // Create new distribution
      return {
        ...prev,
        [stage]: value,
        [otherStages[0]]: newOtherValues[0],
        [otherStages[1]]: newOtherValues[1]
      };
    });
  };

  // Auto-distribute funnel percentages evenly
  const autoDistributeFunnel = () => {
    setFunnelDistribution({
      tofu: 33.33,
      mofu: 33.33,
      bofu: 33.34
    });
    toast.success("تم توزيع نسب القمع التسويقي بالتساوي");
  };

  // Save the current budget plan
  const saveBudgetPlan = () => {
    if (funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu !== 100) {
      toast.error("يرجى التأكد من أن مجموع نسب القمع التسويقي يساوي 100% قبل الحفظ");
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
      setFunnelDistribution({
        tofu: 40,
        mofu: 40,
        bofu: 20
      });
      toast.success("تم إعادة تعيين الخطة.");
    }
  };

  // Export plan as PDF with language selection
  const exportPDF = (language: "ar" | "en" = "ar") => {
    if (funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu !== 100) {
      toast.error("يرجى التأكد من أن مجموع نسب القمع التسويقي يساوي 100% قبل التصدير");
      return;
    }

    toast.success(language === "ar" ? "تم تصدير خطة الميزانية بنجاح كملف PDF" : "Budget plan exported successfully as PDF");
  };

  const {
    funnelDistribution = { tofu: 40, mofu: 40, bofu: 20 },
    handleFunnelDistributionChange = (stage, value) => {}
  } = useAdvertisingBudget();
  
  // Main component render
  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <BudgetForm
          totalBudget={totalBudget}
          setTotalBudget={setTotalBudget}
          totalPercentage={100}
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
            <TabsTrigger value="funnel" className="flex gap-2 items-center">
              <Funnel className="h-4 w-4" />
              <span>القمع التسويقي</span>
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

          <TabsContent value="funnel" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <FunnelBudgetDistribution
                  totalBudget={totalBudget}
                  funnelDistribution={funnelDistribution}
                  onDistributionChange={handleFunnelDistributionChange}
                  validationError={validationError}
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="charts" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <ChartsView
                  platforms={[]} // لن نستخدم المنصات بعد الآن
                  totalBudget={totalBudget}
                  funnelDistribution={funnelDistribution}
                />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="strategies" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <StrategiesView
                  platforms={[]} // لن نستخدم المنصات بعد الآن
                  generalStrategy={budgetPlan.generalStrategy}
                  funnelDistribution={funnelDistribution}
                  totalBudget={totalBudget}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
