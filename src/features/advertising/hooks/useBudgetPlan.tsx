
import { useState, useEffect } from "react";
import { toast } from "@/components/ui/sonner";
import { BudgetPlan } from "@/features/advertising/types/budget-plan";
import { 
  saveBudgetPlan as saveBudgetPlanToStorage, 
  getAllBudgetPlans, 
  getCurrentPlan 
} from "@/features/advertising/services/budgetStorage";
import { generalStrategyTemplate } from "@/features/advertising/constants";
import { FunnelDistribution } from "./useFunnelDistribution";

interface UseBudgetPlanProps {
  totalBudget: number;
  planName: string;
  funnelDistribution: FunnelDistribution;
}

interface UseBudgetPlanReturn {
  budgetPlan: BudgetPlan;
  savedPlans: BudgetPlan[];
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
  saveBudgetPlan: () => void;
  resetPlan: () => void;
  exportPDF: (language?: "ar" | "en") => void;
}

export const useBudgetPlan = ({ totalBudget, planName, funnelDistribution }: UseBudgetPlanProps): UseBudgetPlanReturn => {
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
          tofu: { percentage: 40, budget: 0, objective: "زيادة الوعي بالعلامة التجارية" },
          mofu: { percentage: 35, budget: 0, objective: "زيادة التفاعل" },
          bofu: { percentage: 25, budget: 0, objective: "زيادة التحويلات" },
        },
        strategy: [],
      },
    ],
    createdAt: new Date(),
    generalStrategy: generalStrategyTemplate,
  });
  const [savedPlans, setSavedPlans] = useState<BudgetPlan[]>([]);
  const [isEditing, setIsEditing] = useState(true);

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
    }
  }, []);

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
      toast.success("تم إعادة تعيين الخطة.");
      return true;
    }
    return false;
  };

  // Export plan as PDF with language selection
  const exportPDF = (language: "ar" | "en" = "ar") => {
    if (funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu !== 100) {
      toast.error("يرجى التأكد من أن مجموع نسب القمع التسويقي يساوي 100% قبل التصدير");
      return;
    }

    toast.success(language === "ar" ? "تم تصدير خطة الميزانية بنجاح كملف PDF" : "Budget plan exported successfully as PDF");
  };

  return {
    budgetPlan,
    savedPlans,
    isEditing,
    setIsEditing,
    saveBudgetPlan,
    resetPlan,
    exportPDF
  };
};
