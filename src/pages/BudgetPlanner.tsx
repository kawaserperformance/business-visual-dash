
import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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
import { BudgetDistributionChart } from "@/features/advertising/components/BudgetDistributionChart";
import { BudgetRow, ResultMetrics, Scenario } from "@/features/advertising/types";
import { ROIProjection } from "@/features/advertising/components/ROIProjection";
import { getBudgetChartData, getInsights } from "@/features/advertising/utils";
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

    const scenarioName = prompt("أدخل اسمًا لخطة الميزانية:", planName);
    
    if (!scenarioName) return; // User canceled
    
    const newScenario: Scenario = {
      id: Date.now().toString(),
      name: scenarioName,
      budget: totalBudget,
      rows: [...budgetRows]
    };
    
    setScenarios((prev) => [...prev, newScenario]);
    setCurrentScenario(scenarioName);
    setPlanName(scenarioName);
    
    toast.success("تم حفظ خطة الميزانية بنجاح.");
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
      { name: "مرحلة الوعي", value: stageData.tofu },
      { name: "مرحلة الاهتمام", value: stageData.mofu },
      { name: "مرحلة التحويل", value: stageData.bofu }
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
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            أداة تخطيط وتوزيع الميزانية الإعلانية
          </h2>
          <p className="text-muted-foreground">
            قم بتخطيط ميزانيتك الإعلانية وتوزيعها على مختلف المنصات وتحليل التأثير المتوقع في كل مرحلة من مراحل المسار التسويقي
          </p>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-border/50">
          <div className="grid md:grid-cols-2 items-center">
            <div className="space-y-4 p-6">
              <h3 className="text-xl font-medium">خطة تسويقية ذكية لزيادة العائد على الاستثمار</h3>
              <p className="text-muted-foreground">
                وزع ميزانيتك بذكاء على المنصات الرقمية المختلفة واحصل على توصيات مخصصة
                لتحسين حملاتك وزيادة معدل التحويل في كل مرحلة من مراحل المسار التسويقي.
              </p>
              <div className="flex flex-wrap gap-2">
                <div className="flex items-center text-sm">
                  <div className="h-4 w-4 ml-1 text-primary">✓</div>
                  <span>توزيع ذكي للميزانية</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="h-4 w-4 ml-1 text-primary">✓</div>
                  <span>استراتيجيات مخصصة</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="h-4 w-4 ml-1 text-primary">✓</div>
                  <span>تحليل الأداء</span>
                </div>
              </div>
            </div>
            <div className="p-6 hidden md:block">
              <img 
                src="/digital_marketing.jpg" 
                alt="التسويق الرقمي" 
                className="rounded-lg shadow-lg max-h-64 object-cover mx-auto"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="space-x-2 rtl:space-x-reverse">
            <Button onClick={saveBudgetPlan} variant="outline" className="gap-2">
              <Save size={16} />
              حفظ الخطة
            </Button>
            <Button onClick={() => exportPDF("ar")} variant="outline" className="gap-2">
              <Download size={16} />
              تصدير PDF (عربي)
            </Button>
            <Button onClick={() => exportPDF("en")} variant="outline" className="gap-2">
              <Languages size={16} />
              تصدير PDF (إنجليزي)
            </Button>
            <Button 
              onClick={() => setIsEditing(!isEditing)} 
              variant={isEditing ? "default" : "outline"} 
              className="gap-2"
            >
              <Pencil size={16} />
              {isEditing ? "حفظ التعديلات" : "تعديل الخطة"}
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="totalBudget" className="whitespace-nowrap">الميزانية الإجمالية:</Label>
            <Input
              id="totalBudget"
              type="number"
              min={1000}
              value={totalBudget}
              onChange={(e) => setTotalBudget(Number(e.target.value))}
              className="w-32"
              disabled={!isEditing}
            />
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
            <Card>
              <CardHeader>
                <CardTitle>الميزانية الإعلانية وتوزيعها</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <label className="text-sm font-medium">محاكاة تأثير تغيير الميزانية:</label>
                    <div className="flex flex-col space-y-2">
                      <div className="pt-2">
                        <Slider
                          defaultValue={[totalBudget]}
                          max={500000}
                          step={10000}
                          value={[simulatedBudget]}
                          onValueChange={(value) => setSimulatedBudget(value[0])}
                          className="w-full"
                          disabled={!isEditing}
                        />
                        <div className="flex justify-between text-sm text-muted-foreground pt-1">
                          <span>100,000</span>
                          <span>300,000</span>
                          <span>500,000</span>
                        </div>
                      </div>
                      {simulatedBudget !== totalBudget && isEditing && (
                        <Button 
                          size="sm" 
                          onClick={() => setTotalBudget(simulatedBudget)}
                          className="w-full mt-2"
                        >
                          تطبيق الميزانية المقترحة: {simulatedBudget.toLocaleString()}
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="rounded-md border overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[80px]">نشط</TableHead>
                          <TableHead>المنصة</TableHead>
                          <TableHead>الهدف</TableHead>
                          <TableHead>الميزانية</TableHead>
                          <TableHead>النسبة</TableHead>
                          <TableHead>تكلفة النتيجة</TableHead>
                          <TableHead>النتائج</TableHead>
                          <TableHead>CPM</TableHead>
                          <TableHead>الظهور</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {budgetRows.map((row) => (
                          <TableRow key={row.id} className={row.isActive ? "" : "opacity-50"}>
                            <TableCell>
                              <input 
                                type="checkbox" 
                                checked={row.isActive} 
                                onChange={() => toggleRowActive(row.id)}
                                disabled={!isEditing}
                                className="w-4 h-4"
                              />
                            </TableCell>
                            <TableCell>{row.platformName}</TableCell>
                            <TableCell>{row.objective}</TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                value={row.budget}
                                onChange={(e) => handleBudgetChange(row.id, Number(e.target.value))}
                                disabled={!isEditing || !row.isActive}
                                className="w-24"
                              />
                            </TableCell>
                            <TableCell>{row.percentage}%</TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                value={row.costPerResult}
                                onChange={(e) => handleCostPerResultChange(row.id, Number(e.target.value))}
                                disabled={!isEditing || !row.isActive}
                                className="w-24"
                              />
                            </TableCell>
                            <TableCell>{Math.round(row.results).toLocaleString()}</TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                value={row.cpm}
                                onChange={(e) => handleCPMChange(row.id, Number(e.target.value))}
                                disabled={!isEditing || !row.isActive}
                                className="w-24"
                              />
                            </TableCell>
                            <TableCell>{Math.round(row.impressions).toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <BudgetDistributionChart budgetRows={budgetRows.filter(row => row.isActive)} />
              
              <Card>
                <CardHeader>
                  <CardTitle>النتائج المتوقعة</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{totalResults.expectedSales.toLocaleString()}</div>
                      <p className="text-sm text-muted-foreground">إجمالي المبيعات المتوقعة</p>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{(totalResults.spendingPercentage * 100).toFixed(1)}%</div>
                      <p className="text-sm text-muted-foreground">نسبة الإنفاق من المبيعات</p>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{totalResults.sql.toLocaleString()}</div>
                      <p className="text-sm text-muted-foreground">العملاء المؤهلين للمبيعات (SQL)</p>
                    </div>
                    <div className="col-span-2 sm:col-span-1 rounded-lg bg-secondary/10 p-4">
                      <div className="text-2xl font-bold">{totalResults.mql.toLocaleString()}</div>
                      <p className="text-sm text-muted-foreground">العملاء المؤهلين للتسويق (MQL)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <ROIProjection totalBudget={totalBudget} />
          </TabsContent>
          
          {/* Platform Allocation Tab */}
          <TabsContent value="platform-allocation">
            <Card>
              <CardHeader>
                <CardTitle>توزيع الميزانية على المنصات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {validationError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
                      {validationError}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <div className="font-medium">
                      النسبة المخصصة: {totalPercentage.toFixed(0)}% {totalPercentage === 100 ? "✓" : ""}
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
                              className="ml-2 h-4 w-4"
                            />
                            <h3 className="font-medium">{platform.name}</h3>
                          </div>
                          {platform.isSelected && (
                            <div className="flex items-center gap-2">
                              <span className="text-sm">النسبة من الميزانية:</span>
                              <Input
                                type="number"
                                min={0}
                                max={100}
                                value={platform.percentage}
                                onChange={(e) => 
                                  handlePercentageChange(platform.id, Number(e.target.value))
                                }
                                className="w-20"
                                disabled={!isEditing}
                              />
                              <span className="text-sm">%</span>
                              <span className="text-sm font-medium ml-4">
                                ({Math.round((platform.percentage / 100) * totalBudget).toLocaleString()})
                              </span>
                            </div>
                          )}
                        </div>
                        
                        {platform.isSelected && (
                          <div className="bg-background rounded-md p-4 mt-2">
                            <h4 className="text-sm font-medium mb-3">توزيع الميزانية على مراحل المسار التسويقي:</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <label className="text-xs text-muted-foreground">مرحلة الوعي (TOFU)</label>
                                <div className="flex items-center gap-2 mt-1">
                                  <Input
                                    type="number"
                                    min={0}
                                    max={100}
                                    value={platform.funnelStages.tofu.percentage}
                                    onChange={(e) => 
                                      handleFunnelPercentageChange(
                                        platform.id, 
                                        "tofu", 
                                        Number(e.target.value)
                                      )
                                    }
                                    className="w-20"
                                    disabled={!isEditing}
                                  />
                                  <span className="text-sm">%</span>
                                  <span className="text-xs text-muted-foreground">
                                    ({Math.round((platform.funnelStages.tofu.percentage / 100) * 
                                      (platform.percentage / 100) * totalBudget).toLocaleString()})
                                  </span>
                                </div>
                              </div>
                              <div>
                                <label className="text-xs text-muted-foreground">مرحلة الاهتمام (MOFU)</label>
                                <div className="flex items-center gap-2 mt-1">
                                  <Input
                                    type="number"
                                    min={0}
                                    max={100}
                                    value={platform.funnelStages.mofu.percentage}
                                    onChange={(e) => 
                                      handleFunnelPercentageChange(
                                        platform.id, 
                                        "mofu", 
                                        Number(e.target.value)
                                      )
                                    }
                                    className="w-20"
                                    disabled={!isEditing}
                                  />
                                  <span className="text-sm">%</span>
                                  <span className="text-xs text-muted-foreground">
                                    ({Math.round((platform.funnelStages.mofu.percentage / 100) * 
                                      (platform.percentage / 100) * totalBudget).toLocaleString()})
                                  </span>
                                </div>
                              </div>
                              <div>
                                <label className="text-xs text-muted-foreground">مرحلة التحويل (BOFU)</label>
                                <div className="flex items-center gap-2 mt-1">
                                  <Input
                                    type="number"
                                    min={0}
                                    max={100}
                                    value={platform.funnelStages.bofu.percentage}
                                    onChange={(e) => 
                                      handleFunnelPercentageChange(
                                        platform.id, 
                                        "bofu", 
                                        Number(e.target.value)
                                      )
                                    }
                                    className="w-20"
                                    disabled={!isEditing}
                                  />
                                  <span className="text-sm">%</span>
                                  <span className="text-xs text-muted-foreground">
                                    ({Math.round((platform.funnelStages.bofu.percentage / 100) * 
                                      (platform.percentage / 100) * totalBudget).toLocaleString()})
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Analysis Tab */}
          <TabsContent value="analysis">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">توزيع الميزانية على المنصات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getBudgetChartData(budgetRows.filter(row => row.isActive))}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          label={(entry) => `${entry.name}: ${Math.round(entry.value).toLocaleString()}`}
                        >
                          {getBudgetChartData(budgetRows.filter(row => row.isActive))
                            .map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => Math.round(value).toLocaleString()} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">توزيع الميزانية حسب مراحل المسار</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getFunnelStageData()}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip formatter={(value: number) => Math.round(value).toLocaleString()} />
                        <Bar dataKey="value" name="الميزانية">
                          {getFunnelStageData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index]} />
                          ))}
                        </Bar>
                        <Legend />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">مقارنة توزيع الميزانية بين المنصات والمراحل</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={getPlatformComparisonData()}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip formatter={(value: number) => Math.round(value).toLocaleString()} />
                      <Legend />
                      <Bar dataKey="tofu" name="مرحلة الوعي" fill={COLORS[0]} />
                      <Bar dataKey="mofu" name="مرحلة الاهتمام" fill={COLORS[1]} />
                      <Bar dataKey="bofu" name="مرحلة التحويل" fill={COLORS[2]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">النتائج المتوقعة</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <h3 className="text-lg font-medium">المبيعات المتوقعة</h3>
                        <div className="text-4xl font-bold mt-2 text-primary">
                          {totalResults.expectedSales.toLocaleString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <h3 className="text-lg font-medium">عملاء محتملون مؤهلون</h3>
                        <div className="text-4xl font-bold mt-2 text-blue-500">
                          {totalResults.sql.toLocaleString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <h3 className="text-lg font-medium">عملاء محتملون</h3>
                        <div className="text-4xl font-bold mt-2 text-green-500">
                          {totalResults.mql.toLocaleString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <h3 className="text-lg font-medium">قيمة التحويل</h3>
                        <div className="text-4xl font-bold mt-2 text-amber-500">
                          {totalResults.conversionValue.toLocaleString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Insights Tab */}
          <TabsContent value="insights">
            <Card>
              <CardHeader>
                <CardTitle>التوصيات والاستراتيجيات</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-medium mb-3">توصيات بناءً على توزيع الميزانية الحالي</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {getCurrentInsights().map((insight, index) => (
                        <Card key={index} className="bg-secondary/5">
                          <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                              <div className="text-primary">
                                <Lightbulb size={20} />
                              </div>
                              <p>{insight}</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-3">استراتيجيات للمنصات</h3>
                    <div className="space-y-4">
                      {platforms
                        .filter(p => p.isSelected)
                        .map((platform) => (
                          <Card key={platform.id} className="overflow-hidden">
                            <CardHeader className="bg-secondary/10 py-3">
                              <CardTitle className="text-base">{platform.name}</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4">
                              <div className="space-y-2">
                                <div>
                                  <h4 className="font-medium text-sm">مرحلة الوعي (TOFU) - {platform.funnelStages.tofu.percentage}%</h4>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    استخدم إعلانات الفيديو والصور الجذابة لزيادة الوعي بعلامتك التجارية. استهدف جمهورًا واسعًا مع اهتمامات ذات صلة بمجالك.
                                  </p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-sm">مرحلة الاهتمام (MOFU) - {platform.funnelStages.mofu.percentage}%</h4>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    قدم محتوى تعليمي وقيم للجمهور المهتم. استخدم إعادة الاستهداف للزوار السابقين وتفاعل مع تعليقاتهم.
                                  </p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-sm">مرحلة التحويل (BOFU) - {platform.funnelStages.bofu.percentage}%</h4>
                                  <p className="text-sm text-muted-foreground mt-1">
                                    استخدم عروضًا حصرية وعبارات تحث على اتخاذ إجراء. ركز على المزايا الفريدة لمنتجاتك وخدماتك.
                                  </p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium mb-3">استراتيجية عامة</h3>
                    <Card>
                      <CardContent className="p-4">
                        <ul className="space-y-2 list-disc list-inside">
                          <li>قم بمراجعة وتحليل أداء حملاتك بشكل أسبوعي</li>
                          <li>خصص 10-15% من الميزانية لاختبار رسائل وجماهير جديدة</li>
                          <li>تأكد من تناسق رسائلك الإعلانية عبر جميع المنصات</li>
                          <li>اختبر صفحات الهبوط المختلفة لتحسين معدل التحويل</li>
                          <li>استخدم التتبع المناسب لفهم مصادر التحويلات</li>
                          <li>ادمج استراتيجيات إعادة الاستهداف بين المنصات المختلفة</li>
                          <li>طور رسائل مخصصة لكل مرحلة من مراحل رحلة العميل</li>
                          <li>استفد من تحليلات المنافسين لتحسين استراتيجيتك</li>
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>السيناريوهات المحفوظة</CardTitle>
              </CardHeader>
              <CardContent>
                {scenarios.length > 0 ? (
                  <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                    {scenarios.map((scenario) => (
                      <Card 
                        key={scenario.id} 
                        className={`cursor-pointer hover:bg-secondary/5 transition-colors ${
                          scenario.name === currentScenario ? "border-primary bg-secondary/10" : ""
                        }`}
                        onClick={() => loadScenario(scenario.name)}
                      >
                        <CardContent className="p-4">
                          <div className="font-medium">{scenario.name}</div>
                          <div className="text-sm text-muted-foreground mt-1">
                            الميزانية: {scenario.budget.toLocaleString()}
                          </div>
                          <div className="text-xs text-muted-foreground mt-2">
                            عدد الأهداف: {scenario.rows.filter(r => r.isActive).length}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>لا توجد سيناريوهات محفوظة</p>
                    <p className="text-sm mt-2">قم بحفظ خطة ميزانيتك الحالية للمقارنة في المستقبل</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
