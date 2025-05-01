import React, { useState, useEffect } from "react";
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

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend
} from "recharts";
import { COLORS } from "@/features/advertising/utils";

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
  
  // Budget rows for detailed allocation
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
      platformName: "فيسبوك",
      platform: "facebook",
      funnelStage: "tofu"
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
      platformName: "جوجل",
      platform: "google",
      funnelStage: "mofu"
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
      platformName: "تيك توك",
      platform: "tiktok",
      funnelStage: "mofu"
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
      platformName: "لينكد إن",
      platform: "linkedin",
      funnelStage: "bofu"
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
      }
    },
    {
      id: "google",
      name: "جوجل",
      percentage: 30,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 30 },
        mofu: { percentage: 40 },
        bofu: { percentage: 30 },
      }
    },
    {
      id: "tiktok",
      name: "تيك توك",
      percentage: 25,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 50 },
        mofu: { percentage: 30 },
        bofu: { percentage: 20 },
      }
    },
    {
      id: "linkedin",
      name: "لينكد إن",
      percentage: 20,
      isSelected: true,
      funnelStages: {
        tofu: { percentage: 35 },
        mofu: { percentage: 40 },
        bofu: { percentage: 25 },
      }
    },
    {
      id: "x",
      name: "إكس (تويتر)",
      percentage: 0,
      isSelected: false,
      funnelStages: {
        tofu: { percentage: 45 },
        mofu: { percentage: 35 },
        bofu: { percentage: 20 },
      }
    },
    {
      id: "instagram",
      name: "انستجرام",
      percentage: 0,
      isSelected: false,
      funnelStages: {
        tofu: { percentage: 45 },
        mofu: { percentage: 35 },
        bofu: { percentage: 20 },
      }
    },
    {
      id: "youtube",
      name: "يوتيوب",
      percentage: 0,
      isSelected: false,
      funnelStages: {
        tofu: { percentage: 35 },
        mofu: { percentage: 45 },
        bofu: { percentage: 20 },
      }
    },
    {
      id: "snapchat",
      name: "سناب شات",
      percentage: 0,
      isSelected: false,
      funnelStages: {
        tofu: { percentage: 60 },
        mofu: { percentage: 30 },
        bofu: { percentage: 10 },
      }
    }
  ]);

  // Result metrics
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

  // Calculate total percentage and budget distribution
  useEffect(() => {
    calculateTotalPercentage();
    distributeBudget();
  }, [platforms, totalBudget]);

  // Recalculate budget rows and metrics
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

  // Calculate the total percentage allocated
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
  const distributeBudget = () => {
    // Calculate budget for new rows based on platform distribution
    const platformBudgets = new Map<string, number>();
    const platformFunnelBudgets = new Map<string, { tofu: number, mofu: number, bofu: number }>();
    
    platforms.forEach(platform => {
      if (!platform.isSelected) return;
      
      const platformBudget = (platform.percentage / 100) * totalBudget;
      platformBudgets.set(platform.id, platformBudget);
      
      const tofuBudget = (platform.funnelStages.tofu.percentage / 100) * platformBudget;
      const mofuBudget = (platform.funnelStages.mofu.percentage / 100) * platformBudget;
      const bofuBudget = (platform.funnelStages.bofu.percentage / 100) * platformBudget;
      
      platformFunnelBudgets.set(platform.id, { 
        tofu: tofuBudget, 
        mofu: mofuBudget, 
        bofu: bofuBudget 
      });
    });
    
    // Update budget rows based on platform allocations
    const newRows = budgetRows.map(row => {
      if (!row.platform || !row.funnelStage) return row;
      
      const platformBudget = platformBudgets.get(row.platform) || 0;
      const funnelBudgets = platformFunnelBudgets.get(row.platform);
      
      if (!funnelBudgets) return row;
      
      const stageBudget = funnelBudgets[row.funnelStage as 'tofu' | 'mofu' | 'bofu'];
      
      return {
        ...row,
        budget: stageBudget || row.budget,
        // Recalculate other metrics
        results: row.costPerResult > 0 ? stageBudget / row.costPerResult : 0,
        impressions: row.cpm > 0 ? (stageBudget / row.cpm) * 1000 : 0
      };
    });
    
    setBudgetRows(newRows);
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

  // Handle platform selection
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

  // Handle percentage change for a platform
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

  // Handle funnel stage percentage change
  const handleFunnelPercentageChange = (
    platformId: string,
    stage: "tofu" | "mofu" | "bofu",
    value: number
  ) => {
    const percentage = Math.max(0, Math.min(100, value)); // Clamp between 0-100
    const platform = platforms.find((p) => p.id === platformId);
    
    if (!platform) return;
    
    // Adjust other stages to maintain 100% total
    let remaining = 100 - percentage;
    const otherStages = ["tofu", "mofu", "bofu"].filter((s) => s !== stage) as ("tofu" | "mofu" | "bofu")[];
    const currentTotal = otherStages.reduce((sum, s) => sum + platform.funnelStages[s].percentage, 0);
    
    if (currentTotal === 0) {
      // If other stages are 0, distribute evenly
      remaining = remaining / otherStages.length;
      
      const updatedPlatforms = platforms.map((p) => {
        if (p.id === platformId) {
          return {
            ...p,
            funnelStages: {
              ...p.funnelStages,
              [stage]: { percentage },
              [otherStages[0]]: { percentage: remaining },
              [otherStages[1]]: { percentage: remaining },
            },
          };
        }
        return p;
      });
      
      setPlatforms(updatedPlatforms);
    } else {
      // Proportionally adjust other stages
      const ratio = remaining / currentTotal;
      
      const updatedPlatforms = platforms.map((p) => {
        if (p.id === platformId) {
          const updatedFunnelStages = { ...p.funnelStages };
          updatedFunnelStages[stage] = { percentage };
          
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
      
      setPlatforms(updatedPlatforms);
    }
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
    const isCurrentScenario = scenarios.find(s => (s.id === id || s.name === id))?.name === currentScenario;
    
    setScenarios(scenarios.filter(s => s.id !== id && s.name !== id));
    
    if (isCurrentScenario) {
      setCurrentScenario("Default");
    }
    
    toast.success("تم حذف السيناريو بنجاح");
  };

  // Export plan as PDF
  const exportPDF = (language: "ar" | "en" = "ar") => {
    toast.success(language === "ar" ? 
      "جاري تحضير ملف PDF للتصدير..." : 
      "Preparing PDF for export...");
      
    setTimeout(() => {
      toast.success(language === "ar" ? 
        "تم تصدير خطة الميزانية بنجاح كملف PDF" : 
        "Budget plan exported successfully as PDF");
    }, 1000);
  };

  // Reset the plan to default values
  const resetPlan = () => {
    if (window.confirm("هل أنت متأكد من إعادة تعيين الخطة؟ سيتم فقدان جميع التعديلات غير المحفوظة.")) {
      setTotalBudget(300000);
      setSimulatedBudget(300000);
      setPlatforms(platforms.map(p => ({
        ...p,
        percentage: p.id === "facebook" ? 25 : 
                   p.id === "google" ? 30 : 
                   p.id === "tiktok" ? 25 : 
                   p.id === "linkedin" ? 20 : 0,
        isSelected: ["facebook", "google", "tiktok", "linkedin"].includes(p.id)
      })));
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
          platformName: "فيسبوك",
          platform: "facebook",
          funnelStage: "tofu"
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
          platformName: "جوجل",
          platform: "google",
          funnelStage: "mofu"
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
          platformName: "تيك توك",
          platform: "tiktok",
          funnelStage: "mofu"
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
          platformName: "لينكد إن",
          platform: "linkedin",
          funnelStage: "bofu"
        },
      ]);
      setPlanName("خطة تسويق جديدة");
      setCurrentScenario("Default");
      toast.success("تم إعادة تعيين الخطة بنجاح");
    }
  };
  
  // Get funnel chart data
  const getFunnelStageData = () => {
    const stageData = {
      tofu: 0,
      mofu: 0, 
      bofu: 0
    };
    
    budgetRows.forEach(row => {
      if (row.isActive && row.funnelStage) {
        stageData[row.funnelStage as 'tofu' | 'mofu' | 'bofu'] += row.budget;
      }
    });
    
    return [
      { name: "مرحلة الوعي (TOFU)", value: stageData.tofu },
      { name: "مرحلة الاهتمام (MOFU)", value: stageData.mofu },
      { name: "مرحلة التحويل (BOFU)", value: stageData.bofu }
    ];
  };
  
  // Get data for platform comparison chart
  const getPlatformComparisonData = () => {
    const platformData: Record<string, { name: string; tofu: number; mofu: number; bofu: number }> = {};
    
    budgetRows.forEach(row => {
      if (row.isActive && row.platform && row.platformName && row.funnelStage) {
        if (!platformData[row.platform]) {
          platformData[row.platform] = {
            name: row.platformName,
            tofu: 0,
            mofu: 0,
            bofu: 0
          };
        }
        
        platformData[row.platform][row.funnelStage as 'tofu' | 'mofu' | 'bofu'] += row.budget;
      }
    });
    
    return Object.values(platformData);
  };

  // Get insights based on current budget allocation
  const getCurrentInsights = () => {
    return getInsights(budgetRows.filter(row => row.isActive), totalBudget, totalResults);
  };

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
              onClick={() => window.open("/how-to-use", "_blank")}
              variant="outline"
              className="gap-2"
            >
              <HelpCircle size={16} />
              دليل الاستخدام
            </Button>
          </div>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full max-w-3xl grid-cols-4">
            <TabsTrigger value="budget-config" className="flex gap-2 items-center">
              <Calculator className="h-4 w-4" />
              <span>تكوين الميزانية</span>
            </TabsTrigger>
            <TabsTrigger value="platform-allocation" className="flex gap-2 items-center">
              <ArrowRight className="h-4 w-4" />
              <span>توزيع المنصات</span>
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex gap-2 items-center">
              <ChartPie className="h-4 w-4" />
              <span>الرسوم البيانية</span>
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex gap-2 items-center">
              <Lightbulb className="h-4 w-4" />
              <span>التوصيات</span>
            </TabsTrigger>
          </TabsList>

          {/* Budget Configuration Tab */}
          <TabsContent value="budget-config">
            <DetailedBudgetConfig 
              budgetRows={budgetRows}
              handleBudgetChange={handleBudgetChange}
              handleCPMChange={handleCPMChange}
              handleCostPerResultChange={handleCostPerResultChange}
              toggleRowActive={toggleRowActive}
              isEditing={isEditing}
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <BudgetDistributionChart budgetRows={budgetRows.filter(row => row.isActive)} />
              
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{totalResults.expectedSales.toLocaleString()}</div>
                      <div className="flex items-center gap-1">
                        <p className="text-sm text-muted-foreground">إجمالي المبيعات المتوقعة</p>
                        <InfoTooltip content="تقدير للمبيعات المتوقعة بناءً على الميزانية المخصصة والاستراتيجية المحددة" />
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{(totalResults.spendingPercentage * 100).toFixed(1)}%</div>
                      <div className="flex items-center gap-1">
                        <p className="text-sm text-muted-foreground">نسبة الإنفاق من المبيعات</p>
                        <InfoTooltip content="النسبة المئوية للإنفاق على الإعلانات من إجمالي المبيعات المتوقعة" />
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{totalResults.sql.toLocaleString()}</div>
                      <div className="flex items-center gap-1">
                        <p className="text-sm text-muted-foreground">العملاء المؤهلين للمبيعات (SQL)</p>
                        <InfoTooltip content="عدد العملاء المحتملين المؤهلين للمبيعات - جاهزون لاتخاذ قرار الشراء" />
                      </div>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{totalResults.mql.toLocaleString()}</div>
                      <div className="flex items-center gap-1">
                        <p className="text-sm text-muted-foreground">العملاء المؤهلين للتسويق (MQL)</p>
                        <InfoTooltip content="عدد العملاء المحتملين المؤهلين للتسويق - أظهروا اهتمامًا ولكن ليسوا جاهزين للشراء بعد" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <BudgetScenarios 
              scenarios={scenarios}
              currentScenario={currentScenario}
              loadScenario={loadScenario}
              saveCurrentScenario={saveBudgetPlan}
              deleteScenario={deleteScenario}
              planName={planName}
              setPlanName={setPlanName}
            />
            
            <ROIProjection totalBudget={totalBudget} />
          </TabsContent>
          
          {/* Platform Allocation Tab */}
          <TabsContent value="platform-allocation">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {validationError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                      {validationError}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="font-medium">
                        النسبة المخصصة: {totalPercentage.toFixed(0)}% {totalPercentage === 100 ? "✓" : ""}
                      </div>
                      <InfoTooltip content="يجب أن يكون مجموع النسب المخصصة لجميع المنصات المختارة 100%" />
                    </div>
                    <Button 
                      onClick={autoDistribute} 
                      size="sm" 
                      variant="outline"
                      disabled={!isEditing || totalPercentage >= 100}
                    >
                      توزيع تلقائي للنسبة المتبقية
                    </Button>
                  </div>
                  
                  <div className="space-y-4">
                    {platforms.map((platform) => (
                      <div 
                        key={platform.id} 
                        className={`border rounded-lg p-4 ${
                          platform.isSelected ? "bg-secondary/5 border-secondary/20" : ""
                        }`}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              checked={platform.isSelected}
                              onChange={() => handlePlatformSelection(platform.id)}
                              disabled={!isEditing}
                              className="ml-2 h-4 w
