
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessParams, CalculationResults, formatCurrency } from "@/utils/calculationUtils";

interface CostOptimizationCardProps {
  businessParams: BusinessParams;
  results: CalculationResults;
}

export function CostOptimizationCard({ businessParams, results }: CostOptimizationCardProps) {
  // Calculate some metrics for optimization suggestions
  const fixedCostRatio = (businessParams.monthlyFixedCost / results.totalMonthlyCost) * 100;
  const variableCostRatio = (results.monthlyVariableCost / results.totalMonthlyCost) * 100;
  const marketingCostRatio = (results.totalMarketingCost / results.totalMonthlySales) * 100;
  const profitMarginPercentage = (results.monthlyProfit / results.totalMonthlySales) * 100;
  
  // Determine the highest cost area
  const highestCostArea = fixedCostRatio > variableCostRatio && fixedCostRatio > marketingCostRatio
    ? "التكاليف الثابتة"
    : variableCostRatio > marketingCostRatio
      ? "التكاليف المتغيرة"
      : "تكاليف التسويق";

  // Calculate potential savings if reducing costs by 10%
  const potentialFixedCostSavings = businessParams.monthlyFixedCost * 0.1;
  const potentialVariableCostSavings = results.monthlyVariableCost * 0.1;
  const potentialMarketingCostSavings = results.totalMarketingCost * 0.1;
  
  // Determine the best area for optimization based on potential impact
  const bestOptimizationArea = potentialFixedCostSavings > potentialVariableCostSavings && potentialFixedCostSavings > potentialMarketingCostSavings
    ? "التكاليف الثابتة"
    : potentialVariableCostSavings > potentialMarketingCostSavings
      ? "التكاليف المتغيرة"
      : "تكاليف التسويق";
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>توصيات تحسين التكاليف</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        <div>
          <h3 className="font-medium text-lg mb-2">ملخص تحليل التكاليف</h3>
          <p className="text-muted-foreground">
            تشكل <span className="font-bold">{highestCostArea}</span> النسبة الأكبر من التكاليف الإجمالية ({
              highestCostArea === "التكاليف الثابتة" ? fixedCostRatio.toFixed(1) : 
              highestCostArea === "التكاليف المتغيرة" ? variableCostRatio.toFixed(1) : 
              marketingCostRatio.toFixed(1)
            }%). 
            التركيز على تحسين <span className="font-bold">{bestOptimizationArea}</span> سيعطي أفضل النتائج من حيث تأثير التوفير على الربحية الإجمالية.
          </p>
        </div>
        
        <div>
          <h3 className="font-medium text-lg mb-2">فرص تحسين التكاليف الثابتة</h3>
          <div className="bg-gray-50 p-4 rounded-md border mb-3">
            <p className="font-bold mb-1">الوفر المحتمل عند تخفيض التكاليف الثابتة بنسبة 10%</p>
            <p className="text-green-600 font-bold">{formatCurrency(potentialFixedCostSavings)} ريال شهرياً</p>
          </div>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>دراسة إمكانية التفاوض على تخفيض الإيجارات أو البحث عن مواقع بديلة أكثر اقتصادية.</li>
            <li>مراجعة هيكل الرواتب والمكافآت، والنظر في نماذج التوظيف المرنة أو التعاقد الخارجي لبعض الوظائف.</li>
            <li>تحسين كفاءة استخدام الطاقة والموارد لتقليل تكاليف المرافق والصيانة.</li>
            {fixedCostRatio > 60 && (
              <li className="text-yellow-600">نسبة التكاليف الثابتة مرتفعة، مما قد يشكل خطراً عند انخفاض المبيعات. يفضل العمل على تحويل جزء منها إلى تكاليف متغيرة إن أمكن.</li>
            )}
          </ul>
        </div>
        
        <div>
          <h3 className="font-medium text-lg mb-2">فرص تحسين التكاليف المتغيرة</h3>
          <div className="bg-gray-50 p-4 rounded-md border mb-3">
            <p className="font-bold mb-1">الوفر المحتمل عند تخفيض التكاليف المتغيرة بنسبة 10%</p>
            <p className="text-green-600 font-bold">{formatCurrency(potentialVariableCostSavings)} ريال شهرياً</p>
          </div>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>البحث عن موردين بأسعار أفضل أو التفاوض للحصول على خصومات كمية.</li>
            <li>تحسين كفاءة الإنتاج لتقليل الهدر في المواد الخام والوقت.</li>
            <li>تحسين إدارة المخزون لتقليل تكاليف التخزين والتلف.</li>
            {variableCostRatio > 70 && (
              <li className="text-yellow-600">نسبة التكاليف المتغيرة مرتفعة جداً، مما يعني أن تحسين كفاءة الإنتاج سيكون له تأثير كبير على الربحية.</li>
            )}
          </ul>
        </div>
        
        <div>
          <h3 className="font-medium text-lg mb-2">فرص تحسين تكاليف التسويق</h3>
          <div className="bg-gray-50 p-4 rounded-md border mb-3">
            <p className="font-bold mb-1">الوفر المحتمل عند تحسين كفاءة الإنفاق التسويقي بنسبة 10%</p>
            <p className="text-green-600 font-bold">{formatCurrency(potentialMarketingCostSavings)} ريال شهرياً</p>
          </div>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>تحليل أداء القنوات التسويقية المختلفة وإعادة توجيه الميزانية نحو القنوات الأكثر فعالية.</li>
            <li>مراجعة تكاليف المؤثرين ومقارنة العائد على الاستثمار لكل منهم.</li>
            <li>الاستثمار في تحليلات البيانات لتحسين استهداف العملاء وتقليل الإنفاق غير الفعال.</li>
            {marketingCostRatio > 25 && (
              <li className="text-yellow-600">نسبة الإنفاق التسويقي إلى المبيعات مرتفعة ({marketingCostRatio.toFixed(1)}%)، يجب قياس فعالية كل قناة تسويقية لضمان تحقيق عائد مناسب.</li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-medium text-lg mb-2">خطة عمل مقترحة لتحسين التكاليف</h3>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            <li className="font-medium">المدى القصير (1-3 أشهر):</li>
            <ul className="list-disc list-inside mr-6 mt-1 mb-2">
              <li>تحليل مفصل لبنود التكاليف وتحديد الفرص سريعة التنفيذ.</li>
              <li>التفاوض مع الموردين الحاليين للحصول على أسعار أفضل.</li>
              <li>مراجعة وتحسين كفاءة العمليات اليومية لتقليل الهدر.</li>
            </ul>
            <li className="font-medium">المدى المتوسط (3-6 أشهر):</li>
            <ul className="list-disc list-inside mr-6 mt-1 mb-2">
              <li>تنفيذ برنامج تحسين مستمر للعمليات وتدريب الموظفين على كفاءة استخدام الموارد.</li>
              <li>البحث عن موردين بدائل وتنويع مصادر التوريد.</li>
              <li>إعادة هيكلة استراتيجية التسويق بناءً على تحليل البيانات.</li>
            </ul>
            <li className="font-medium">المدى الطويل (6-12 شهر):</li>
            <ul className="list-disc list-inside mr-6 mt-1">
              <li>دراسة الاستثمار في التكنولوجيا وأتمتة العمليات لتحسين الكفاءة على المدى الطويل.</li>
              <li>النظر في إعادة هيكلة الشركة لتقليل التكاليف الثابتة إذا كانت مرتفعة.</li>
              <li>بناء علاقات استراتيجية طويلة المدى مع الموردين الرئيسيين.</li>
            </ul>
          </ol>
        </div>

        {profitMarginPercentage < 15 && (
          <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200 mt-4">
            <p className="font-bold text-yellow-800 mb-2">تحذير: هامش الربح منخفض</p>
            <p className="text-yellow-700">
              هامش الربح الحالي ({profitMarginPercentage.toFixed(1)}%) منخفض، مما يستدعي اتخاذ إجراءات سريعة لتحسين الكفاءة وخفض التكاليف.
              ننصح بالتركيز على مجالات التحسين ذات التأثير السريع مع العمل على استراتيجية طويلة المدى لتحسين الربحية.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
