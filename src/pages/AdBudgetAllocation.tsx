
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
  Share2,
  Languages,
  Info,
  HelpCircle,
  BookOpen,
  CheckCircle
} from "lucide-react";
import { InsightsRecommendations } from "@/features/advertising/components/InsightsRecommendations";
import { exportToPDF } from "@/features/advertising/utils/pdfExport";
import { ROIProjection } from "@/features/advertising/components/ROIProjection";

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

interface BudgetRowWithPlatform {
  id: string;
  objective: string;
  budget: number;
  percentage: number;
  costPerResult: number;
  results: number;
  cpm: number;
  impressions: number;
  isActive: boolean;
  platform: string;
  platformName: string;
  funnelStage: string;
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

const COLORS = ['#8B5CF6', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#45B39D', '#F4D03F', '#EC7063'];

// Sample marketing images
const marketingImages = [
  "/ad_performance.jpg",
  "/digital_marketing.jpg",
  "/social_media_platforms.jpg",
  "/funnel_stages.jpg"
];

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
    const totalBudget = budgetPlan.totalBudget;
    const totalResults = budgetRows.reduce((sum, row) => sum + row.results, 0);
    const conversionRate = 0.03; // 3% example conversion rate
    
    const resultMetrics = {
      expectedSales: Math.round(totalResults * conversionRate),
      openDeals: Math.round(totalResults * conversionRate * 1.5),
      sql: Math.round(totalResults * 0.05),
      mql: Math.round(totalResults * 0.15),
      spendingPercentage: 100,
      conversionValue: Math.round(totalBudget / (totalResults * conversionRate)),
      sqlConversion: 0.15,
      mqlConversion: 0.25
    };
    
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
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">أداة توزيع ميزانية الإعلانات واستراتيجية التسويق</h2>
          <p className="text-muted-foreground">قم بتوزيع ميزانيتك الإعلانية على مختلف المنصات وتحليل التأثير المتوقع في كل مرحلة من مراحل المسار التسويقي</p>
        </div>
        
        {/* Hero section with image */}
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
                  <CheckCircle className="h-4 w-4 ml-1 text-primary" />
                  <span>توزيع ذكي للميزانية</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 ml-1 text-primary" />
                  <span>استراتيجيات مخصصة</span>
                </div>
                <div className="flex items-center text-sm">
                  <CheckCircle className="h-4 w-4 ml-1 text-primary" />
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
            <Button onClick={resetPlan} variant="outline" className="gap-2 border-red-200 hover:border-red-300">
              <Calculator size={16} />
              إعادة تعيين
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid w-full max-w-lg grid-cols-3">
            <TabsTrigger value="budget" className="flex gap-2 items-center">
              <Calculator className="h-4 w-4" />
              <span>الميزانية والتوزيع</span>
            </TabsTrigger>
            <TabsTrigger value="funnel" className="flex gap-2 items-center">
              <Layers className="h-4 w-4" />
              <span>مراحل المسار التسويقي</span>
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex gap-2 items-center">
              <Lightbulb className="h-4 w-4" />
              <span>التوصيات والرؤى</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="budget" className="space-y-4">
            {/* Budget configuration section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>تكوين الميزانية وتوزيعها</span>
                  <span className={`text-sm ${totalPercentage > 100 ? "text-red-500" : "text-green-500"}`}>
                    {totalPercentage}% / 100%
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="totalBudget">الميزانية الإجمالية</Label>
                    <div className="flex items-center mt-1.5">
                      <Input
                        id="totalBudget"
                        type="number"
                        min="1000"
                        value={totalBudget}
                        onChange={(e) => setTotalBudget(Number(e.target.value))}
                        className="flex-1"
                      />
                      <span className="mr-2">ريال</span>
                    </div>
                  </div>
                  
                  {validationError && (
                    <Alert variant="destructive">
                      <AlertTitle>خطأ في التوزيع</AlertTitle>
                      <AlertDescription>{validationError}</AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium">المنصات</h3>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={autoDistribute}
                        className="text-xs"
                      >
                        توزيع تلقائي للنسبة المتبقية
                      </Button>
                    </div>
                    
                    <div className="grid gap-4">
                      {budgetPlan.platforms.map((platform) => (
                        <div key={platform.id} className="flex items-center space-x-4 rtl:space-x-reverse">
                          <Checkbox
                            id={`platform-${platform.id}`}
                            checked={platform.isSelected}
                            onCheckedChange={() => handlePlatformSelection(platform.id)}
                          />
                          <div className="flex flex-1 items-center justify-between">
                            <Label
                              htmlFor={`platform-${platform.id}`}
                              className="flex-1 cursor-pointer"
                            >
                              {platform.name}
                            </Label>
                            <div className="flex items-center space-x-2 rtl:space-x-reverse">
                              <Input
                                id={`percentage-${platform.id}`}
                                type="number"
                                min="0"
                                max="100"
                                value={platform.percentage}
                                onChange={(e) => handlePercentageChange(
                                  platform.id,
                                  Number(e.target.value)
                                )}
                                disabled={!platform.isSelected}
                                className="w-20 text-left"
                              />
                              <span className="w-8">%</span>
                              <span className="w-28 text-sm text-muted-foreground">
                                {platform.budget.toLocaleString()} ريال
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Charts section */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChartIcon className="h-5 w-5 ml-2" />
                    <span>توزيع الميزانية حسب المنصة</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="w-full aspect-square">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getPlatformChartData()}
                          cx="50%"
                          cy="50%"
                          outerRadius="80%"
                          fill="#8884d8"
                          dataKey="value"
                          nameKey="name"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        >
                          {getPlatformChartData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(value: number) => `${value.toLocaleString()} ريال`}
                        />
                        <Legend layout="vertical" verticalAlign="middle" align="right" />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChartIcon className="h-5 w-5 ml-2" />
                    <span>توزيع الميزانية حسب مرحلة المسار</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="w-full aspect-square">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getFunnelChartData()}
                          cx="50%"
                          cy="50%"
                          outerRadius="80%"
                          fill="#8884d8"
                          dataKey="value"
                          nameKey="label"
                          labelLine={false}
                          label={({ name, percent }) => 
                            percent > 0 ? `${name}: ${(percent * 100).toFixed(0)}%` : ""
                          }
                        >
                          <Cell fill="#8B5CF6" /> {/* TOFU */}
                          <Cell fill="#00C49F" /> {/* MOFU */}
                          <Cell fill="#FFBB28" /> {/* BOFU */}
                        </Pie>
                        <Tooltip
                          formatter={(value: number) => `${value.toLocaleString()} ريال`}
                        />
                        <Legend layout="vertical" verticalAlign="middle" align="right" />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Platform comparison chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChartIcon className="h-5 w-5 ml-2" />
                  <span>مقارنة توزيع المنصات حسب مراحل المسار</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={getPlatformComparisonData()}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value: number) => `${value.toLocaleString()} ريال`}
                      />
                      <Legend />
                      <Bar dataKey="TOFU" stackId="a" fill="#8B5CF6" name="الوعي والوصول" />
                      <Bar dataKey="MOFU" stackId="a" fill="#00C49F" name="الاهتمام والتفكير" />
                      <Bar dataKey="BOFU" stackId="a" fill="#FFBB28" name="التحويل والشراء" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="funnel" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>تكوين مراحل المسار التسويقي</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="p-4 border border-purple-200 bg-purple-50 rounded-md text-center">
                      <h4 className="font-medium text-purple-700">TOFU</h4>
                      <p className="text-sm text-purple-600">الوعي والوصول</p>
                    </div>
                    <div className="p-4 border border-green-200 bg-green-50 rounded-md text-center">
                      <h4 className="font-medium text-green-700">MOFU</h4>
                      <p className="text-sm text-green-600">الاهتمام والتفكير</p>
                    </div>
                    <div className="p-4 border border-yellow-200 bg-yellow-50 rounded-md text-center">
                      <h4 className="font-medium text-yellow-700">BOFU</h4>
                      <p className="text-sm text-yellow-600">التحويل والشراء</p>
                    </div>
                  </div>
                  
                  <Accordion type="single" collapsible className="w-full">
                    {budgetPlan.platforms
                      .filter((platform) => platform.isSelected)
                      .map((platform) => (
                        <AccordionItem key={platform.id} value={platform.id}>
                          <AccordionTrigger className="hover:bg-muted/20 px-4 rounded-lg">
                            <div className="flex justify-between w-full">
                              <span>{platform.name}</span>
                              <span className="text-muted-foreground text-sm">
                                {platform.budget.toLocaleString()} ريال
                              </span>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="px-4">
                            <div className="space-y-4 pt-2">
                              <div className="grid grid-cols-3 gap-4">
                                {/* TOFU */}
                                <div className="space-y-2 p-3 border border-purple-100 rounded-md">
                                  <div className="flex justify-between">
                                    <Label className="text-sm font-medium text-purple-700">
                                      TOFU (الوعي)
                                    </Label>
                                    <span className="text-sm text-muted-foreground">
                                      {platform.funnelStages.tofu.budget.toLocaleString()} ريال
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Input
                                      id={`tofu-${platform.id}`}
                                      type="number"
                                      min="0"
                                      max="100"
                                      value={platform.funnelStages.tofu.percentage}
                                      onChange={(e) => handleFunnelPercentageChange(
                                        platform.id,
                                        "tofu",
                                        Number(e.target.value)
                                      )}
                                      className="text-center"
                                    />
                                    <span>%</span>
                                  </div>
                                  <div className="mt-2 text-xs text-muted-foreground">
                                    {platform.funnelStages.tofu.objective}
                                  </div>
                                </div>
                                
                                {/* MOFU */}
                                <div className="space-y-2 p-3 border border-green-100 rounded-md">
                                  <div className="flex justify-between">
                                    <Label className="text-sm font-medium text-green-700">
                                      MOFU (الاهتمام)
                                    </Label>
                                    <span className="text-sm text-muted-foreground">
                                      {platform.funnelStages.mofu.budget.toLocaleString()} ريال
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Input
                                      id={`mofu-${platform.id}`}
                                      type="number"
                                      min="0"
                                      max="100"
                                      value={platform.funnelStages.mofu.percentage}
                                      onChange={(e) => handleFunnelPercentageChange(
                                        platform.id,
                                        "mofu",
                                        Number(e.target.value)
                                      )}
                                      className="text-center"
                                    />
                                    <span>%</span>
                                  </div>
                                  <div className="mt-2 text-xs text-muted-foreground">
                                    {platform.funnelStages.mofu.objective}
                                  </div>
                                </div>
                                
                                {/* BOFU */}
                                <div className="space-y-2 p-3 border border-yellow-100 rounded-md">
                                  <div className="flex justify-between">
                                    <Label className="text-sm font-medium text-yellow-700">
                                      BOFU (التحويل)
                                    </Label>
                                    <span className="text-sm text-muted-foreground">
                                      {platform.funnelStages.bofu.budget.toLocaleString()} ريال
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Input
                                      id={`bofu-${platform.id}`}
                                      type="number"
                                      min="0"
                                      max="100"
                                      value={platform.funnelStages.bofu.percentage}
                                      onChange={(e) => handleFunnelPercentageChange(
                                        platform.id,
                                        "bofu",
                                        Number(e.target.value)
                                      )}
                                      className="text-center"
                                    />
                                    <span>%</span>
                                  </div>
                                  <div className="mt-2 text-xs text-muted-foreground">
                                    {platform.funnelStages.bofu.objective}
                                  </div>
                                </div>
                              </div>
                              
                              <div className="pt-2">
                                <h4 className="text-sm font-medium mb-2">استراتيجيات مقترحة لمنصة {platform.name}</h4>
                                <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                                  {platform.strategy.map((point, index) => (
                                    <li key={index}>{point}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                  </Accordion>
                </div>
              </CardContent>
            </Card>
            
            {/* ROI Projection */}
            <ROIProjection />
          </TabsContent>
          
          <TabsContent value="insights" className="space-y-4">
            <InsightsRecommendations strategies={budgetPlan.generalStrategy} />
            
            {/* Saved scenarios section */}
            <Card>
              <CardHeader>
                <CardTitle>السيناريوهات المحفوظة</CardTitle>
              </CardHeader>
              <CardContent>
                {savedPlans.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>اسم الخطة</TableHead>
                        <TableHead>الميزانية</TableHead>
                        <TableHead>تاريخ الإنشاء</TableHead>
                        <TableHead>المنصات المستخدمة</TableHead>
                        <TableHead>الإجراءات</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {savedPlans.map((plan) => (
                        <TableRow key={plan.id}>
                          <TableCell className="font-medium">{plan.name}</TableCell>
                          <TableCell>{plan.totalBudget.toLocaleString()} ريال</TableCell>
                          <TableCell>
                            {plan.createdAt.toLocaleDateString("ar-SA")}
                          </TableCell>
                          <TableCell>
                            {plan.platforms
                              .filter((p) => p.isSelected)
                              .map((p) => p.name)
                              .join(", ")}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => loadSavedPlan(plan.id)}
                            >
                              تحميل
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    لا توجد خطط محفوظة بعد. قم بإنشاء وحفظ خطة جديدة.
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
