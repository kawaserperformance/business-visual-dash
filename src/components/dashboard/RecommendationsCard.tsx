
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BusinessParams, CalculationResults, formatCurrency } from "@/utils/calculationUtils";

interface RecommendationsCardProps {
  businessParams: BusinessParams;
  results: CalculationResults;
}

export function RecommendationsCard({
  businessParams,
  results,
}: RecommendationsCardProps) {
  const isProfitable = results.monthlyProfit > 0;
  const breakEvenPercentage = (results.breakEvenUnits / businessParams.monthlyUnits) * 100;
  const profitMargin = (results.monthlyProfit / results.totalMonthlySales) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>التوصيات والرؤى</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-right">
        <div>
          <h3 className="font-medium text-lg">نقطة التعادل</h3>
          <p className="text-muted-foreground">
            تحتاج إلى بيع <span className="font-bold">{Math.ceil(results.breakEvenUnits)}</span> وحدة شهرياً للوصول لنقطة التعادل، 
            وهذا يمثل <span className={breakEvenPercentage > 100 ? "text-dashboard-red font-bold" : "text-dashboard-green font-bold"}>
              {breakEvenPercentage.toFixed(1)}%
            </span> من الإنتاج المتوقع.
          </p>
        </div>

        <div>
          <h3 className="font-medium text-lg">تحليل الربحية</h3>
          <p className="text-muted-foreground">
            المشروع {isProfitable ? (
              <span className="text-dashboard-green font-bold">مربح</span>
            ) : (
              <span className="text-dashboard-red font-bold">غير مربح</span>
            )} حالياً، مع هامش ربح {profitMargin.toFixed(1)}% من إجمالي المبيعات.
          </p>
        </div>

        <div>
          <h3 className="font-medium text-lg">التوصيات</h3>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            {isProfitable ? (
              <>
                <li>يمكن زيادة الإنتاج لتحقيق وفورات الحجم وتقليل التكلفة المتوسطة.</li>
                <li>استثمار جزء من الأرباح في تحسين جودة المنتج لتعزيز المبيعات.</li>
                <li>النظر في توسيع خطوط الإنتاج أو دخول أسواق جديدة.</li>
              </>
            ) : (
              <>
                <li>خفض التكاليف الثابتة حيثما أمكن لتخفيض نقطة التعادل.</li>
                <li>تحسين كفاءة الإنتاج لتقليل التكاليف المتغيرة.</li>
                <li>إعادة النظر في سعر البيع وهامش الربح للوصول للتوازن المناسب.</li>
                <li>زيادة الإنتاج إذا كانت الطاقة الإنتاجية تسمح لتجاوز نقطة التعادل.</li>
              </>
            )}
            <li>تحليل فعالية الإنفاق التسويقي وتوجيهه للقنوات الأكثر تأثيراً.</li>
            <li>مراجعة تكلفة المؤثرين مقارنة بالعائد على الاستثمار.</li>
          </ul>
        </div>

        <div>
          <h3 className="font-medium text-lg">الإنتاج الأمثل</h3>
          <p className="text-muted-foreground">
            {results.breakEvenUnits > businessParams.monthlyUnits ? (
              <>
                لتحقيق الربحية، يجب زيادة الإنتاج إلى <span className="font-bold">{Math.ceil(results.breakEvenUnits * 1.2)}</span> وحدة شهرياً
                لتجاوز نقطة التعادل بهامش آمن.
              </>
            ) : (
              <>
                الإنتاج الحالي جيد، ويمكن تحقيق أرباح أكبر بزيادة الإنتاج إلى <span className="font-bold">{Math.ceil(businessParams.monthlyUnits * 1.2)}</span> وحدة شهرياً
                إذا كان السوق يسمح بذلك.
              </>
            )}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
