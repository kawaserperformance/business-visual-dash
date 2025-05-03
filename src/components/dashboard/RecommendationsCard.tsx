
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessParams, CalculationResults } from "@/utils/calculationUtils";
import { LineChartIcon, TrendingUpIcon, AlertCircleIcon, BellIcon } from "lucide-react";
import { formatCurrency } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";

interface RecommendationsCardProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  businessInfo?: BusinessInformation | null;
  isUsingStoredData?: boolean;
}

export function RecommendationsCard({ 
  businessParams, 
  results, 
  businessInfo = null,
  isUsingStoredData = false 
}: RecommendationsCardProps) {
  // تحديد قائمة التوصيات استناداً إلى نتائج التحليل
  const recommendations = React.useMemo(() => {
    const recommendationsList = [];
    
    const businessName = businessInfo?.basicInfo.businessName || "نشاطك التجاري";
    
    // توصية نقطة التعادل
    if (results.breakEvenUnits > businessParams.monthlyUnits * 0.9) {
      recommendationsList.push({
        title: "المبيعات الحالية قريبة من نقطة التعادل",
        description: `يحتاج ${businessName} إلى زيادة المبيعات الشهرية بنسبة ${((results.breakEvenUnits / businessParams.monthlyUnits - 1) * 100).toFixed(0)}% للوصول إلى نقطة التعادل بأمان.`,
        icon: <LineChartIcon className="h-6 w-6" />,
        priority: "high",
      });
    } else if (results.marginOfSafetyPercentage && results.marginOfSafetyPercentage < 20) {
      recommendationsList.push({
        title: "هامش أمان منخفض",
        description: `هامش الأمان الحالي لديك ${results.marginOfSafetyPercentage?.toFixed(1)}% من المبيعات. يوصى بزيادة المبيعات أو خفض التكاليف لتحقيق هامش أمان أكبر.`,
        icon: <AlertCircleIcon className="h-6 w-6" />,
        priority: "medium",
      });
    }

    // توصية العائد على الاستثمار
    if (results.roi < 15) {
      recommendationsList.push({
        title: "عائد استثمار منخفض",
        description: `العائد الحالي على الاستثمار ${results.roi.toFixed(1)}%. يمكن زيادة العائد من خلال تحسين هامش الربح أو زيادة المبيعات بدون رفع التكاليف الثابتة.`,
        icon: <TrendingUpIcon className="h-6 w-6" />,
        priority: "medium",
      });
    }

    // توصية تكلفة الوحدة
    if (results.unitCostWithVariableMargin > results.sellingPrice * 0.7) {
      recommendationsList.push({
        title: "تكلفة الوحدة مرتفعة نسبياً",
        description: `تكلفة الوحدة تشكل ${((results.unitCostWithVariableMargin / results.sellingPrice) * 100).toFixed(0)}% من سعر البيع. محاولة تقليل التكاليف المباشرة ستساعد في تحسين هامش الربح.`,
        icon: <BellIcon className="h-6 w-6" />,
        priority: "medium",
      });
    }

    // توصية التكاليف الثابتة
    if (businessParams.monthlyFixedCost > results.totalMonthlySales * 0.4) {
      recommendationsList.push({
        title: "التكاليف الثابتة مرتفعة",
        description: `التكاليف الثابتة تشكل ${((businessParams.monthlyFixedCost / results.totalMonthlySales) * 100).toFixed(0)}% من إجمالي المبيعات. مراجعة هيكل التكاليف الثابتة قد يحسن الربحية.`,
        icon: <AlertCircleIcon className="h-6 w-6" />,
        priority: "high",
      });
    }

    // إضافة توصية بناء على البيانات الفعلية في BusinessInfo
    if (businessInfo && businessInfo.marketingStrategy) {
      const marketingBudget = businessInfo.marketingStrategy.marketingBudget || 0;
      const totalSales = results.totalMonthlySales;
      const marketingPercentage = totalSales > 0 ? (marketingBudget / totalSales) * 100 : 0;
      
      if (marketingPercentage > 15) {
        recommendationsList.push({
          title: "ميزانية التسويق مرتفعة",
          description: `تمثل ميزانية التسويق الخاصة بك ${marketingPercentage.toFixed(1)}% من المبيعات. فكر في مراجعة استراتيجيات التسويق لتحسين العائد على الاستثمار التسويقي.`,
          icon: <BellIcon className="h-6 w-6" />,
          priority: "medium",
        });
      }
    }
    
    return recommendationsList;
  }, [businessParams, results, businessInfo]);

  // إذا لم تكن هناك توصيات
  if (recommendations.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>التوصيات والتحسينات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <TrendingUpIcon className="mx-auto h-12 w-12 mb-3 opacity-50" />
            <p className="font-medium">مؤشرات الأداء المالي جيدة!</p>
            <p className="text-sm mt-1">لا توجد توصيات مهمة في الوقت الحالي.</p>
          </div>
        </CardContent>
      </Card>
    );
  }
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>التوصيات والتحسينات</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations.map((recommendation, index) => (
          <div
            key={index}
            className={`flex gap-3 p-3 rounded-lg ${
              recommendation.priority === "high"
                ? "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                : recommendation.priority === "medium"
                ? "bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800"
                : "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
            }`}
          >
            <div
              className={`shrink-0 ${
                recommendation.priority === "high"
                  ? "text-red-600 dark:text-red-400"
                  : recommendation.priority === "medium"
                  ? "text-amber-600 dark:text-amber-400"
                  : "text-blue-600 dark:text-blue-400"
              }`}
            >
              {recommendation.icon}
            </div>
            <div>
              <h4
                className={`font-semibold ${
                  recommendation.priority === "high"
                    ? "text-red-700 dark:text-red-300"
                    : recommendation.priority === "medium"
                    ? "text-amber-700 dark:text-amber-300"
                    : "text-blue-700 dark:text-blue-300"
                }`}
              >
                {recommendation.title}
              </h4>
              <p
                className={`text-sm ${
                  recommendation.priority === "high"
                    ? "text-red-600 dark:text-red-400"
                    : recommendation.priority === "medium"
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-blue-600 dark:text-blue-400"
                }`}
              >
                {recommendation.description}
              </p>
            </div>
          </div>
        ))}
        
        {isUsingStoredData && (
          <div className="mt-4 pt-4 border-t text-sm text-muted-foreground">
            التوصيات مبنية على البيانات الفعلية للنشاط التجاري
          </div>
        )}
      </CardContent>
    </Card>
  );
}
