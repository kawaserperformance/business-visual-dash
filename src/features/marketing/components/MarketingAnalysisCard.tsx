
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/utils/calculationUtils";
import { FunnelDistribution, BusinessMetricsResults } from "@/utils/calculationUtils";

interface MarketingAnalysisCardProps {
  funnelDistribution: FunnelDistribution;
  results: BusinessMetricsResults;
}

export const MarketingAnalysisCard: React.FC<MarketingAnalysisCardProps> = ({
  funnelDistribution,
  results
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>تحليل الأداء التسويقي</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-medium text-lg mb-2">تحليل التكاليف</h3>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>
              ميزانية التوعية (TOFU): {formatCurrency(results.funnelBudget?.tofu || 0)} 
              ({funnelDistribution.tofu}% من الميزانية)
            </li>
            <li>
              ميزانية الاهتمام (MOFU): {formatCurrency(results.funnelBudget?.mofu || 0)} 
              ({funnelDistribution.mofu}% من الميزانية)
            </li>
            <li>
              ميزانية التحويل (BOFU): {formatCurrency(results.funnelBudget?.bofu || 0)} 
              ({funnelDistribution.bofu}% من الميزانية)
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-medium text-lg mb-2">التوصيات</h3>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
            <li>
              {funnelDistribution.tofu < 30 
                ? "زيادة الميزانية المخصصة للتوعية لبناء قاعدة جمهور أوسع"
                : "نسبة ميزانية التوعية مناسبة لبناء الوعي بالعلامة التجارية"}
            </li>
            <li>
              {funnelDistribution.mofu < 20
                ? "زيادة الميزانية المخصصة لمرحلة الاهتمام لتحسين تفاعل الجمهور"
                : "نسبة ميزانية مرحلة الاهتمام مناسبة لتعزيز تفاعل الجمهور"}
            </li>
            <li>
              {funnelDistribution.bofu > 40
                ? "تخفيض نسبة ميزانية التحويل وزيادة الاستثمار في المراحل العليا من القمع"
                : "نسبة ميزانية التحويل مناسبة لتحقيق النتائج المرجوة"}
            </li>
            <li>
              تطوير استراتيجية محتوى متكاملة تناسب كل مرحلة من مراحل القمع التسويقي
            </li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
