
import React, { useState, useEffect, useMemo } from "react";
import { useAdBudgetAllocation } from "@/features/advertising/hooks/useAdBudgetAllocation";
import { BudgetForm } from "@/features/advertising/components/BudgetForm";
import { AdBudgetTabs } from "@/features/advertising/components/AdBudgetTabs";
import { Platform } from "@/features/advertising/types/budget-plan";
import { v4 as uuidv4 } from "uuid";

// قائمة المنصات الافتراضية
const defaultPlatforms: Platform[] = [
  {
    id: uuidv4(),
    name: "فيسبوك",
    percentage: 30,
    isSelected: false,
    budget: 0,
    funnelStages: {
      tofu: { percentage: 50, budget: 0, objective: "زيادة الوعي بالعلامة التجارية" },
      mofu: { percentage: 30, budget: 0, objective: "إشراك الجمهور المستهدف" },
      bofu: { percentage: 20, budget: 0, objective: "تحويل العملاء المحتملين" }
    },
    strategy: [
      "استهدف جمهورًا واسعًا مع تحسين الإعلانات للحصول على مشاهدات ونقرات",
      "استخدم إعلانات الفيديو القصيرة لزيادة التفاعل",
      "تحسين استراتيجيات إعادة الاستهداف للعملاء المحتملين"
    ]
  },
  {
    id: uuidv4(),
    name: "انستغرام",
    percentage: 25,
    isSelected: false,
    budget: 0,
    funnelStages: {
      tofu: { percentage: 40, budget: 0, objective: "إنشاء محتوى جذاب بصريًا" },
      mofu: { percentage: 40, budget: 0, objective: "تطوير علاقات مع المتابعين" },
      bofu: { percentage: 20, budget: 0, objective: "عرض المنتجات والخدمات" }
    },
    strategy: [
      "الاستثمار في محتوى بصري عالي الجودة وإعلانات القصص",
      "التعاون مع مؤثرين في مجالك لزيادة الوصول",
      "استخدام ميزات التسوق داخل التطبيق للمبيعات المباشرة"
    ]
  },
  {
    id: uuidv4(),
    name: "جوجل",
    percentage: 35,
    isSelected: false,
    budget: 0,
    funnelStages: {
      tofu: { percentage: 30, budget: 0, objective: "استهداف الكلمات المفتاحية ذات الحجم العالي" },
      mofu: { percentage: 40, budget: 0, objective: "استهداف كلمات مفتاحية أكثر تخصصًا" },
      bofu: { percentage: 30, budget: 0, objective: "استهداف كلمات مفتاحية تحويلية" }
    },
    strategy: [
      "التركيز على استراتيجية محتوى قوية لتحسين محركات البحث",
      "استخدام إعلانات البحث المدفوعة للكلمات المفتاحية التنافسية",
      "تحسين معدل النقر إلى الظهور من خلال نصوص إعلانية قوية"
    ]
  },
  {
    id: uuidv4(),
    name: "تويتر",
    percentage: 15,
    isSelected: false,
    budget: 0,
    funnelStages: {
      tofu: { percentage: 60, budget: 0, objective: "المشاركة في المحادثات الرائجة" },
      mofu: { percentage: 30, budget: 0, objective: "بناء مجتمع نشط" },
      bofu: { percentage: 10, budget: 0, objective: "تحويل المتابعين إلى عملاء" }
    },
    strategy: [
      "استخدام الهاشتاغات الشائعة والمشاركة في المحادثات المتداولة",
      "النشر المنتظم للمحتوى المفيد والمثير للاهتمام",
      "استخدام إعلانات ترويج التغريدات للوصول إلى جمهور أوسع"
    ]
  },
  {
    id: uuidv4(),
    name: "يوتيوب",
    percentage: 20,
    isSelected: false,
    budget: 0,
    funnelStages: {
      tofu: { percentage: 50, budget: 0, objective: "بناء الوعي من خلال محتوى فيديو جذاب" },
      mofu: { percentage: 35, budget: 0, objective: "تقديم محتوى تثقيفي متعمق" },
      bofu: { percentage: 15, budget: 0, objective: "تحويل المشاهدين إلى عملاء" }
    },
    strategy: [
      "إنشاء محتوى فيديو عالي الجودة يستهدف كلمات مفتاحية محددة",
      "الاستثمار في إعلانات تخطي بعد 5 ثوان للوصول الأوسع",
      "إنشاء سلسلة فيديوهات تعليمية لبناء الثقة والسلطة"
    ]
  }
];

export default function AdBudgetAllocation() {
  const {
    totalBudget,
    setTotalBudget,
    simulatedBudget,
    setSimulatedBudget,
    planName,
    setPlanName,
    funnelDistribution,
    budgetPlan,
    savedPlans,
    validationError,
    activeTab,
    setActiveTab,
    handleFunnelDistributionChange,
    saveBudgetPlan,
    resetPlan,
    exportPDF
  } = useAdBudgetAllocation();

  const [platforms, setPlatforms] = useState<Platform[]>(defaultPlatforms);
  
  // استخدام مصفوفة تبعيات أكثر فعالية وتجنب إعادة الحساب المستمر
  const platformDependencies = useMemo(() => {
    return platforms
      .filter(p => p.isSelected)
      .map(p => `${p.id}-${p.percentage}`)
      .join(',');
  }, [platforms]);
  
  // حساب ميزانية كل منصة بناءً على النسبة المئوية
  useEffect(() => {
    const updatedPlatforms = platforms.map(platform => {
      if (platform.isSelected) {
        const platformBudget = (platform.percentage / 100) * totalBudget;
        
        // تحديث الميزانية لكل مرحلة من مراحل القمع
        const tofuBudget = (platform.funnelStages.tofu.percentage / 100) * platformBudget;
        const mofuBudget = (platform.funnelStages.mofu.percentage / 100) * platformBudget;
        const bofuBudget = (platform.funnelStages.bofu.percentage / 100) * platformBudget;
        
        return {
          ...platform,
          budget: platformBudget,
          funnelStages: {
            tofu: { ...platform.funnelStages.tofu, budget: tofuBudget },
            mofu: { ...platform.funnelStages.mofu, budget: mofuBudget },
            bofu: { ...platform.funnelStages.bofu, budget: bofuBudget }
          }
        };
      }
      return platform;
    });
    
    setPlatforms(updatedPlatforms);
  }, [totalBudget, platformDependencies]);
  
  // وظيفة لاختيار المنصات
  const handlePlatformSelection = (platformId: string) => {
    setPlatforms(currentPlatforms => 
      currentPlatforms.map(platform => 
        platform.id === platformId 
          ? { ...platform, isSelected: !platform.isSelected } 
          : platform
      )
    );
  };
  
  // وظيفة لتغيير النسبة المئوية للمنصة
  const handlePercentageChange = (platformId: string, value: number) => {
    setPlatforms(currentPlatforms => 
      currentPlatforms.map(platform => 
        platform.id === platformId 
          ? { ...platform, percentage: value } 
          : platform
      )
    );
  };
  
  // وظيفة لتوزيع النسبة المئوية المتبقية تلقائيًا
  const autoDistributePlatforms = () => {
    const selectedPlatforms = platforms.filter(p => p.isSelected);
    if (selectedPlatforms.length === 0) return;
    
    const equalPercentage = 100 / selectedPlatforms.length;
    
    setPlatforms(currentPlatforms => 
      currentPlatforms.map(platform => 
        platform.isSelected 
          ? { ...platform, percentage: equalPercentage } 
          : platform
      )
    );
  };
  
  return (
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

      <AdBudgetTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalBudget={totalBudget}
        funnelDistribution={funnelDistribution}
        onDistributionChange={handleFunnelDistributionChange}
        validationError={validationError}
        generalStrategy={budgetPlan.generalStrategy}
        platforms={platforms}
        handlePlatformSelection={handlePlatformSelection}
        handlePercentageChange={handlePercentageChange}
        autoDistributePlatforms={autoDistributePlatforms}
      />
    </div>
  );
}
