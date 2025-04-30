
import React, { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  Legend,
} from "recharts";
import { ChartContainer, ChartTooltip } from "@/components/ui/chart";
import { toast } from "@/components/ui/sonner";
import {
  Download,
  PieChart as PieChartIcon,
  BarChart as BarChartIcon,
  Save,
  Lightbulb,
  Upload,
  Calculator,
  Layers,
  Share2
} from "lucide-react";

// Types for the budget allocation tool
interface Platform {
  id: string;
  name: string;
  percentage: number;
  isSelected: boolean;
  budget: number;
  funnelStages: {
    tofu: { percentage: number; budget: number; objective: string };
    mofu: { percentage: number; budget: number; objective: string };
    bofu: { percentage: number; budget: number; objective: string };
  };
  strategy: string[];
}

interface BudgetPlan {
  id: string;
  name: string;
  totalBudget: number;
  platforms: Platform[];
  createdAt: Date;
  generalStrategy: string[];
}

const defaultFunnelDistribution = {
  facebook: { tofu: 40, mofu: 35, bofu: 25 },
  google: { tofu: 30, mofu: 40, bofu: 30 },
  tiktok: { tofu: 50, mofu: 30, bofu: 20 },
  linkedin: { tofu: 35, mofu: 40, bofu: 25 },
  x: { tofu: 45, mofu: 35, bofu: 20 },
  instagram: { tofu: 45, mofu: 35, bofu: 20 },
  youtube: { tofu: 35, mofu: 45, bofu: 20 },
  snapchat: { tofu: 60, mofu: 30, bofu: 10 },
};

const platformObjectives = {
  facebook: {
    tofu: "الوصول والوعي بالعلامة التجارية",
    mofu: "التفاعل ومشاهدة الفيديو",
    bofu: "زيارة الموقع والمبيعات",
  },
  google: {
    tofu: "إعلانات العرض والوعي",
    mofu: "مشاهدات يوتيوب وإعلانات الاكتشاف",
    bofu: "إعلانات البحث والتحويلات",
  },
  tiktok: {
    tofu: "مشاهدة الفيديو والوعي",
    mofu: "التفاعل والمتابعة",
    bofu: "التحويلات وزيارات الموقع",
  },
  linkedin: {
    tofu: "الوعي بالعلامة التجارية",
    mofu: "زيادة مشاركة المحتوى",
    bofu: "جمع العملاء المحتملين",
  },
  x: {
    tofu: "الوصول والظهور",
    mofu: "التفاعل والمتابعات",
    bofu: "زيارات الموقع والتحميلات",
  },
  instagram: {
    tofu: "الوصول واكتشاف المنتج",
    mofu: "التفاعل والمشاركات",
    bofu: "زيارة المتجر والشراء",
  },
  youtube: {
    tofu: "الوعي بالعلامة التجارية",
    mofu: "مشاهدات الفيديو وزمن المشاهدة",
    bofu: "النقرات والتحويلات",
  },
  snapchat: {
    tofu: "الوصول والفلاتر",
    mofu: "مشاهدة المحتوى",
    bofu: "السحب لأعلى والتحويلات",
  },
};

const platformStrategies = {
  facebook: [
    "استخدم صور وفيديوهات عالية الجودة من 15-60 ثانية",
    "استهدف الجمهور بناءً على الاهتمامات والسلوكيات",
    "استخدم إعادة الاستهداف للجمهور الذي تفاعل مع إعلاناتك",
    "قم بتنويع الإعلانات بين صور، كاروسيل وفيديو",
    "اختبر عدة نسخ إعلانية مختلفة لكل حملة",
  ],
  google: [
    "استخدم كلمات مفتاحية محددة لزيادة معدل التحويل",
    "اضبط الإعلانات المرئية بأحجام متعددة",
    "استخدم استراتيجيات المزايدة الذكية للتحويلات",
    "خصص الإعلانات حسب نوع الجهاز (موبايل/كمبيوتر)",
    "استخدم ملحقات الإعلانات لزيادة معدل النقر",
  ],
  tiktok: [
    "أنشئ محتوى قصير وجذاب من 15-20 ثانية",
    "استخدم الموسيقى والتحديات الشائعة",
    "تعاون مع صناع المحتوى المؤثرين",
    "كن أصيلاً وممتعاً في المحتوى",
    "ركز على اتجاهات الجمهور الشاب",
  ],
  linkedin: [
    "استخدم محتوى متخصص واحترافي",
    "استهدف حسب المسمى الوظيفي والصناعة",
    "ركز على العائد من الاستثمار في الرسائل",
    "استخدم تنسيقات المقالات الطويلة للمراحل العليا من المسار",
    "استهدف الشركات بحسب حجمها",
  ],
  x: [
    "استخدم الهاشتاجات الشائعة والمرتبطة",
    "شارك في المحادثات النشطة",
    "استخدم مقاطع فيديو قصيرة وصور جذابة",
    "تفاعل مباشرة مع الردود والتعليقات",
    "ركز على الأحداث الجارية المرتبطة بنشاطك",
  ],
  instagram: [
    "اعتمد على المحتوى البصري عالي الجودة",
    "استخدم القصص للمحتوى المؤقت والمشاركات",
    "استثمر في الاستوديو الإبداعي لتصميم الإعلانات",
    "استخدم علامات المنتجات للتسوق",
    "تعاون مع مؤثرين متوسطي الحجم",
  ],
  youtube: [
    "استثمر في محتوى فيديو عالي الجودة",
    "اضبط إعلانات تخطي المحتوى الجذابة في أول 5 ثواني",
    "استهدف حسب اهتمامات الفيديو والقنوات",
    "استخدم إعلانات متعددة الأنواع (مضمنة، تخطي، عرض)",
    "ركز على المحتوى التعليمي ذي الصلة بمنتجك",
  ],
  snapchat: [
    "استخدم فلاتر وعدسات مخصصة لحملاتك",
    "ركز على المحتوى الترفيهي والمرح",
    "استهدف حسب الموقع الجغرافي",
    "صمم محتوى قصير ومباشر",
    "استخدم ميزة التسوق المباشر في التطبيق",
  ],
};

const generalStrategyTemplate = [
  "قسم الميزانية بين مراحل المسار التسويقي حسب أهداف العمل",
  "خصص 10% من الميزانية لاختبار أفكار جديدة",
  "قم بإعادة استهداف الجمهور بين المنصات المختلفة",
  "ركز على قياس النتائج وتحسين الحملات أسبوعياً",
  "حسّن الصفحات المقصودة لزيادة معدل التحويل",
  "تأكد من تتبع التحويلات على جميع المنصات",
  "استخدم رسائل متسقة عبر جميع المنصات مع تخصيصها لكل منصة",
  "راجع أداء الإعلانات بشكل منتظم وأوقف الإعلانات ذات الأداء الضعيف",
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#45B39D', '#F4D03F', '#EC7063'];

export default function AdBudgetAllocation() {
  const [totalBudget, setTotalBudget] = useState<number>(10000);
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

    const planName = prompt("أدخل اسمًا لخطة الميزانية:", budgetPlan.name);
    
    if (!planName) return; // User canceled
    
    const newPlan = {
      ...budgetPlan,
      id: Date.now().toString(),
      name: planName,
      createdAt: new Date(),
    };
    
    setSavedPlans((prev) => [...prev, newPlan]);
    setBudgetPlan(newPlan);
    toast.success("تم حفظ خطة الميزانية بنجاح.");
  };

  // Load a saved plan
  const loadSavedPlan = (planId: string) => {
    const plan = savedPlans.find((p) => p.id === planId);
    if (plan) {
      setBudgetPlan(plan);
      setTotalBudget(plan.totalBudget);
      toast.success(`تم تحميل الخطة: ${plan.name}`);
    }
  };

  // Export plan as PDF (mock function)
  const exportPDF = () => {
    toast.success("سيتم تنزيل الخطة كملف PDF قريبًا.");
    // In a real implementation, this would generate and download a PDF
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

  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <h2 className="text-3xl font-bold tracking-tight">أداة توزيع ميزانية الإعلانات واستراتيجية التسويق</h2>

        <div className="flex flex-wrap gap-4 justify-between items-center">
          <div className="space-x-2 rtl:space-x-reverse">
            <Button onClick={saveBudgetPlan} variant="outline" className="gap-2">
              <Save size={16} />
              حفظ الخطة
            </Button>
            <Button onClick={exportPDF} variant="outline" className="gap-2">
              <Download size={16} />
              تصدير PDF
            </Button>
            <Button onClick={resetPlan} variant="outline" className="gap-2">
              <Calculator size={16} />
              إعادة تعيين
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="budget">الميزانية والتوزيع</TabsTrigger>
            <TabsTrigger value="funnel">مراحل المسار التسويقي</TabsTrigger>
            <TabsTrigger value="strategy">الاستراتيجية</TabsTrigger>
          </TabsList>
          
          {/* Budget Allocation Tab */}
          <TabsContent value="budget" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Budget Input */}
              <Card className="md:col-span-1">
                <CardHeader>
                  <CardTitle>الميزانية الإجمالية</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="total-budget">الميزانية الإجمالية:</Label>
                    <Input
                      id="total-budget"
                      type="number"
                      value={totalBudget}
                      onChange={(e) => setTotalBudget(Number(e.target.value))}
                      className="text-left rtl:text-right"
                      min={0}
                    />
                  </div>

                  <Alert className={totalPercentage === 100 ? "bg-green-50 border-green-200" : "bg-amber-50 border-amber-200"}>
                    <AlertTitle className="flex items-center gap-2">
                      {totalPercentage === 100 ? "✅ التوزيع مكتمل" : "⚠️ التوزيع غير مكتمل"}
                    </AlertTitle>
                    <AlertDescription>
                      المجموع الحالي: {totalPercentage}% {totalPercentage === 100 ? "" : `(المتبقي: ${100 - totalPercentage}%)`}
                    </AlertDescription>
                  </Alert>

                  {validationError && (
                    <Alert variant="destructive">
                      <AlertTitle>خطأ في التوزيع</AlertTitle>
                      <AlertDescription>{validationError}</AlertDescription>
                    </Alert>
                  )}

                  <Button 
                    onClick={autoDistribute} 
                    disabled={totalPercentage >= 100}
                    className="w-full"
                  >
                    توزيع النسب المتبقية تلقائيًا
                  </Button>
                </CardContent>
              </Card>

              {/* Platform Selection */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>اختيار المنصات وتوزيع الميزانية</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {budgetPlan.platforms.map((platform) => (
                        <div key={platform.id} className="border rounded-lg p-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Checkbox
                                id={`platform-${platform.id}`}
                                checked={platform.isSelected}
                                onCheckedChange={() => handlePlatformSelection(platform.id)}
                              />
                              <Label
                                htmlFor={`platform-${platform.id}`}
                                className={platform.isSelected ? "font-medium" : "text-muted-foreground"}
                              >
                                {platform.name}
                              </Label>
                            </div>
                          </div>
                          
                          {platform.isSelected && (
                            <div className="space-y-2 pt-2">
                              <div className="flex items-center justify-between gap-2">
                                <Label htmlFor={`percentage-${platform.id}`} className="text-sm">
                                  النسبة:
                                </Label>
                                <Input
                                  id={`percentage-${platform.id}`}
                                  type="number"
                                  value={platform.percentage}
                                  onChange={(e) => handlePercentageChange(platform.id, Number(e.target.value))}
                                  className="max-w-20 text-left rtl:text-right"
                                  min={0}
                                  max={100}
                                />
                                <span className="text-sm">%</span>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                الميزانية: {platform.budget.toLocaleString()}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Budget Distribution Visualization */}
            {budgetPlan.platforms.some((p) => p.isSelected && p.percentage > 0) && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChartIcon size={20} />
                    توزيع الميزانية بين المنصات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ChartContainer
                      config={{
                        platforms: { color: "#0088FE" },
                      }}
                      className="h-full"
                    >
                      <PieChart>
                        <Pie
                          data={getPlatformChartData()}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={120}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {getPlatformChartData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <ChartTooltip formatter={(value) => value.toLocaleString()} />
                        <Legend layout="vertical" verticalAlign="middle" align="right" />
                      </PieChart>
                    </ChartContainer>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
          
          {/* Funnel Breakdown Tab */}
          <TabsContent value="funnel" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>توزيع مراحل المسار التسويقي</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-8">
                    {budgetPlan.platforms
                      .filter((platform) => platform.isSelected && platform.percentage > 0)
                      .map((platform) => (
                        <div key={platform.id} className="space-y-4">
                          <h3 className="text-lg font-medium">{platform.name}</h3>
                          <div className="space-y-4">
                            {/* TOFU */}
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <Label className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                  مرحلة الوعي (TOFU)
                                </Label>
                                <div className="flex items-center gap-2">
                                  <Input
                                    type="number"
                                    value={platform.funnelStages.tofu.percentage}
                                    onChange={(e) =>
                                      handleFunnelPercentageChange(
                                        platform.id,
                                        "tofu",
                                        Number(e.target.value)
                                      )
                                    }
                                    className="max-w-16 text-left rtl:text-right"
                                    min={0}
                                    max={100}
                                  />
                                  <span>%</span>
                                </div>
                              </div>
                              <div className="text-sm">
                                الميزانية: {platform.funnelStages.tofu.budget.toLocaleString()}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                الهدف: {platform.funnelStages.tofu.objective}
                              </div>
                            </div>

                            {/* MOFU */}
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <Label className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                  مرحلة الاهتمام (MOFU)
                                </Label>
                                <div className="flex items-center gap-2">
                                  <Input
                                    type="number"
                                    value={platform.funnelStages.mofu.percentage}
                                    onChange={(e) =>
                                      handleFunnelPercentageChange(
                                        platform.id,
                                        "mofu",
                                        Number(e.target.value)
                                      )
                                    }
                                    className="max-w-16 text-left rtl:text-right"
                                    min={0}
                                    max={100}
                                  />
                                  <span>%</span>
                                </div>
                              </div>
                              <div className="text-sm">
                                الميزانية: {platform.funnelStages.mofu.budget.toLocaleString()}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                الهدف: {platform.funnelStages.mofu.objective}
                              </div>
                            </div>

                            {/* BOFU */}
                            <div className="space-y-2">
                              <div className="flex justify-between items-center">
                                <Label className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                                  مرحلة التحويل (BOFU)
                                </Label>
                                <div className="flex items-center gap-2">
                                  <Input
                                    type="number"
                                    value={platform.funnelStages.bofu.percentage}
                                    onChange={(e) =>
                                      handleFunnelPercentageChange(
                                        platform.id,
                                        "bofu",
                                        Number(e.target.value)
                                      )
                                    }
                                    className="max-w-16 text-left rtl:text-right"
                                    min={0}
                                    max={100}
                                  />
                                  <span>%</span>
                                </div>
                              </div>
                              <div className="text-sm">
                                الميزانية: {platform.funnelStages.bofu.budget.toLocaleString()}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                الهدف: {platform.funnelStages.bofu.objective}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}

                    {!budgetPlan.platforms.some((p) => p.isSelected && p.percentage > 0) && (
                      <div className="text-center py-10 text-muted-foreground">
                        يرجى اختيار منصة وتخصيص ميزانية أولاً
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Funnel Visualizations */}
              {budgetPlan.platforms.some((p) => p.isSelected && p.percentage > 0) && (
                <div className="space-y-6">
                  {/* Funnel Stage Distribution */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Layers size={20} />
                        توزيع الميزانية حسب مراحل المسار
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ChartContainer
                          config={{
                            TOFU: { color: "#0088FE", label: "الوعي والوصول" },
                            MOFU: { color: "#00C49F", label: "الاهتمام والتفكير" },
                            BOFU: { color: "#FFBB28", label: "التحويل والشراء" },
                          }}
                          className="h-full"
                        >
                          <PieChart>
                            <Pie
                              data={getFunnelChartData()}
                              dataKey="value"
                              nameKey="name"
                              cx="50%"
                              cy="50%"
                              outerRadius={120}
                              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                            >
                              {getFunnelChartData().map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index]} />
                              ))}
                            </Pie>
                            <ChartTooltip formatter={(value) => value.toLocaleString()} />
                            <Legend />
                          </PieChart>
                        </ChartContainer>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Platform Comparison */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChartIcon size={20} />
                        مقارنة توزيع المراحل بين المنصات
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-80">
                        <ChartContainer
                          config={{
                            TOFU: { color: "#0088FE", label: "الوعي والوصول" },
                            MOFU: { color: "#00C49F", label: "الاهتمام والتفكير" },
                            BOFU: { color: "#FFBB28", label: "التحويل والشراء" },
                          }}
                          className="h-full"
                        >
                          <BarChart data={getPlatformComparisonData()}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value) => value.toLocaleString()} />
                            <Legend />
                            <Bar dataKey="TOFU" name="مرحلة الوعي" fill="#0088FE" />
                            <Bar dataKey="MOFU" name="مرحلة الاهتمام" fill="#00C49F" />
                            <Bar dataKey="BOFU" name="مرحلة التحويل" fill="#FFBB28" />
                          </BarChart>
                        </ChartContainer>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </TabsContent>
          
          {/* Strategy Tab */}
          <TabsContent value="strategy" className="space-y-6">
            {budgetPlan.platforms.some((p) => p.isSelected && p.percentage > 0) ? (
              <div className="space-y-6">
                {/* General Strategy */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb size={20} />
                      الاستراتيجية العامة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 list-disc list-inside">
                      {budgetPlan.generalStrategy.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Platform Strategies */}
                <div className="grid grid-cols-1 gap-6">
                  <Accordion type="multiple" className="w-full">
                    {budgetPlan.platforms
                      .filter((platform) => platform.isSelected && platform.percentage > 0)
                      .map((platform) => (
                        <AccordionItem key={platform.id} value={platform.id}>
                          <AccordionTrigger className="text-lg">
                            استراتيجية {platform.name}
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="border rounded-lg p-3 bg-blue-50">
                                  <h4 className="font-medium mb-2">مرحلة الوعي (TOFU)</h4>
                                  <div className="text-sm mb-1">
                                    الميزانية: {platform.funnelStages.tofu.budget.toLocaleString()} ({platform.funnelStages.tofu.percentage}%)
                                  </div>
                                  <div className="text-sm font-medium">الهدف: {platform.funnelStages.tofu.objective}</div>
                                </div>
                                <div className="border rounded-lg p-3 bg-green-50">
                                  <h4 className="font-medium mb-2">مرحلة الاهتمام (MOFU)</h4>
                                  <div className="text-sm mb-1">
                                    الميزانية: {platform.funnelStages.mofu.budget.toLocaleString()} ({platform.funnelStages.mofu.percentage}%)
                                  </div>
                                  <div className="text-sm font-medium">الهدف: {platform.funnelStages.mofu.objective}</div>
                                </div>
                                <div className="border rounded-lg p-3 bg-orange-50">
                                  <h4 className="font-medium mb-2">مرحلة التحويل (BOFU)</h4>
                                  <div className="text-sm mb-1">
                                    الميزانية: {platform.funnelStages.bofu.budget.toLocaleString()} ({platform.funnelStages.bofu.percentage}%)
                                  </div>
                                  <div className="text-sm font-medium">الهدف: {platform.funnelStages.bofu.objective}</div>
                                </div>
                              </div>
                              
                              <div className="mt-4">
                                <h4 className="font-medium mb-2">توصيات استراتيجية:</h4>
                                <ul className="space-y-2 list-disc list-inside">
                                  {platform.strategy.map((item, index) => (
                                    <li key={index}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                  </Accordion>
                </div>
              </div>
            ) : (
              <Card>
                <CardContent className="py-8">
                  <div className="text-center space-y-3">
                    <Lightbulb className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="font-medium text-lg">لم يتم توزيع الميزانية بعد</h3>
                    <p className="text-muted-foreground">
                      يرجى اختيار المنصات وتخصيص الميزانية أولاً لعرض الاستراتيجية المقترحة
                    </p>
                    <Button onClick={() => setActiveTab("budget")} variant="outline">
                      العودة إلى توزيع الميزانية
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Saved Plans */}
        {savedPlans.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Save size={20} />
                الخطط المحفوظة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {savedPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className={`border rounded-lg p-4 cursor-pointer hover:bg-accent/10 transition-colors ${
                      budgetPlan.id === plan.id ? "border-primary ring-1 ring-primary" : ""
                    }`}
                    onClick={() => loadSavedPlan(plan.id)}
                  >
                    <h3 className="font-medium">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      الميزانية: {plan.totalBudget.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {plan.platforms.filter((p) => p.isSelected).length} منصات
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(plan.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

