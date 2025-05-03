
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

  // Calculate contribution margin
  const contributionMargin = results.sellingPrice - results.unitCostWithVariableMargin - (results.sellingPrice * (businessParams.marketingCosts.advertisingCostPercentage / 100));
  const contributionMarginPercent = (contributionMargin / results.sellingPrice) * 100;

  // Calculate marketing cost ratio
  const marketingToSalesRatio = (results.totalMarketingCost / results.totalMonthlySales) * 100;

  // Calculate safety margin
  const safetyMargin = isProfitable ? 
    ((businessParams.monthlyUnits - results.breakEvenUnits) / businessParams.monthlyUnits) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>التوصيات والرؤى التحليلية</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 text-right">
        <div>
          <h3 className="font-medium text-lg mb-2">ملخص الوضع الحالي</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground">نقطة التعادل</p>
              <p className="font-bold text-xl">{Math.ceil(results.breakEvenUnits)} وحدة</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground">الربح الشهري</p>
              <p className={`font-bold text-xl ${isProfitable ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(results.monthlyProfit)} ريال
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground">هامش الربح</p>
              <p className={`font-bold text-xl ${profitMargin > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {profitMargin.toFixed(1)}%
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground">العائد على الاستثمار</p>
              <p className={`font-bold text-xl ${results.roi > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {results.roi.toFixed(1)}%
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground">فترة استرداد الاستثمار</p>
              <p className="font-bold text-xl">
                {results.paybackPeriodMonths < 100 ? results.paybackPeriodMonths.toFixed(1) : '∞'} شهر
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg border">
              <p className="text-sm text-muted-foreground">هامش الأمان</p>
              <p className={`font-bold text-xl ${safetyMargin > 20 ? 'text-green-600' : safetyMargin > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                {safetyMargin.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-medium text-lg mb-2">تحليل نقطة التعادل</h3>
          <p className="text-muted-foreground">
            تحتاج إلى بيع <span className="font-bold">{Math.ceil(results.breakEvenUnits)}</span> وحدة شهرياً للوصول لنقطة التعادل، 
            وهذا يمثل <span className={breakEvenPercentage > 100 ? "text-red-600 font-bold" : "text-blue-600 font-bold"}>
              {breakEvenPercentage.toFixed(1)}%
            </span> من الإنتاج المتوقع.
            {breakEvenPercentage > 100 ? " وهذا يعني أن الإنتاج الحالي غير كافٍ للوصول لنقطة التعادل." : ""}
          </p>
          {contributionMarginPercent < 20 && (
            <p className="text-yellow-600 mt-2">
              هامش المساهمة الحالي ({contributionMarginPercent.toFixed(1)}%) منخفض، مما يجعل الوصول لنقطة التعادل أصعب. يجب العمل على تحسين هذا الهامش.
            </p>
          )}
        </div>

        <div>
          <h3 className="font-medium text-lg mb-2">تحليل الربحية</h3>
          <p className="text-muted-foreground">
            المشروع {isProfitable ? (
              <span className="text-green-600 font-bold">مربح</span>
            ) : (
              <span className="text-red-600 font-bold">غير مربح</span>
            )} حالياً، مع هامش ربح {profitMargin.toFixed(1)}% من إجمالي المبيعات.
          </p>
          <p className="text-muted-foreground mt-2">
            سعر البيع الحالي ({formatCurrency(results.sellingPrice)} ريال) {
              results.sellingPrice > results.unitCostWithVariableMargin * 1.5
                ? "جيد نسبياً ويوفر هامش ربح مناسب."
                : "قريب من تكلفة الإنتاج، مما يقلل من هامش الربح."
            }
          </p>
          {marketingToSalesRatio > 30 && (
            <p className="text-yellow-600 mt-2">
              تكاليف التسويق تشكل نسبة كبيرة ({marketingToSalesRatio.toFixed(1)}%) من المبيعات. يمكن النظر في تحسين كفاءة الإنفاق التسويقي.
            </p>
          )}
        </div>

        <div>
          <h3 className="font-medium text-lg mb-2">التوصيات</h3>
          <ul className="list-disc list-inside space-y-1.5 text-muted-foreground">
            {isProfitable ? (
              <>
                {safetyMargin < 20 && (
                  <li>زيادة الإنتاج لتحسين هامش الأمان وتقليل المخاطر.</li>
                )}
                {contributionMarginPercent < 25 && (
                  <li>العمل على تحسين هامش المساهمة من خلال خفض التكاليف المتغيرة أو زيادة سعر البيع.</li>
                )}
                <li>يمكن زيادة الإنتاج لتحقيق وفورات الحجم وتقليل التكلفة المتوسطة.</li>
                <li>استثمار جزء من الأرباح في تحسين جودة المنتج لتعزيز المبيعات.</li>
                {results.roi > 20 && (
                  <li>النظر في توسيع خطوط الإنتاج أو دخول أسواق جديدة نظراً لارتفاع العائد على الاستثمار.</li>
                )}
              </>
            ) : (
              <>
                {results.breakEvenUnits <= businessParams.monthlyUnits * 1.2 && (
                  <li>زيادة الإنتاج بنسبة {Math.ceil((results.breakEvenUnits / businessParams.monthlyUnits - 1) * 100) + 10}% على الأقل لتجاوز نقطة التعادل.</li>
                )}
                {results.unitCostWithVariableMargin > results.sellingPrice * 0.7 && (
                  <li>خفض تكاليف الإنتاج المباشرة، فهي تشكل نسبة كبيرة من سعر البيع.</li>
                )}
                <li>خفض التكاليف الثابتة حيثما أمكن لتخفيض نقطة التعادل.</li>
                <li>تحسين كفاءة الإنتاج لتقليل التكاليف المتغيرة.</li>
                <li>إعادة النظر في سعر البيع وهامش الربح للوصول للتوازن المناسب.</li>
                {marketingToSalesRatio > 20 && (
                  <li>مراجعة الإنفاق التسويقي وتركيزه على القنوات الأكثر فعالية.</li>
                )}
              </>
            )}
            <li>تحليل فعالية الإنفاق التسويقي وتوجيهه للقنوات الأكثر تأثيراً.</li>
            {businessParams.marketingCosts.influencerCost > businessParams.marketingCosts.contentProductionCost * 2 && (
              <li>مراجعة تكلفة المؤثرين مقارنة بالعائد على الاستثمار، حيث تشكل نسبة كبيرة من التكاليف التسويقية.</li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="font-medium text-lg mb-2">الإنتاج الأمثل</h3>
          <p className="text-muted-foreground">
            {results.breakEvenUnits > businessParams.monthlyUnits ? (
              <>
                لتحقيق الربحية، يجب زيادة الإنتاج إلى <span className="font-bold">{Math.ceil(results.breakEvenUnits * 1.2)}</span> وحدة شهرياً
                لتجاوز نقطة التعادل بهامش آمن.
              </>
            ) : (
              <>
                الإنتاج الحالي {safetyMargin > 20 ? "جيد ويوفر هامش أمان مناسب" : "يتجاوز نقطة التعادل لكن بهامش أمان منخفض"}، 
                ويمكن تحقيق أرباح أكبر بزيادة الإنتاج إلى <span className="font-bold">{Math.ceil(businessParams.monthlyUnits * 1.2)}</span> وحدة شهرياً
                إذا كان السوق يسمح بذلك.
              </>
            )}
          </p>
        </div>

        <div>
          <h3 className="font-medium text-lg mb-2">مقاييس الأداء الرئيسية</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">تكلفة الوحدة</p>
              <p className="font-medium">{formatCurrency(results.unitCostWithVariableMargin)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">سعر البيع</p>
              <p className="font-medium">{formatCurrency(results.sellingPrice)} ريال</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">هامش المساهمة للوحدة</p>
              <p className="font-medium">{formatCurrency(contributionMargin)} ريال ({contributionMarginPercent.toFixed(1)}%)</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">إجمالي التكاليف الشهرية</p>
              <p className="font-medium">{formatCurrency(results.totalMonthlyCost)} ريال</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
