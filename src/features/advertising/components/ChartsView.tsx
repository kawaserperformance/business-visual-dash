
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ChartThemeProvider from "@/components/charts/ChartThemeProvider";
import { ModernPieChart } from "@/components/charts/ModernPieChart";
import { BudgetDistributionChart } from "./BudgetDistributionChart";
import { ModernBarChart } from "@/components/charts/ModernBarChart";
import { Platform } from "@/features/advertising/types/budget-plan";
import { formatCurrency } from "@/utils/calculationUtils";
import { FunnelIcon } from "lucide-react";

interface ChartsViewProps {
  platforms: Platform[];
  totalBudget: number;
  funnelDistribution: { tofu: number; mofu: number; bofu: number };
}

export const ChartsView: React.FC<ChartsViewProps> = ({ platforms, totalBudget, funnelDistribution }) => {
  // Prepare data for the funnel chart
  const funnelChartData = [
    { 
      name: "الوعي (TOFU)",
      value: (funnelDistribution.tofu / 100) * totalBudget
    },
    {
      name: "الاهتمام (MOFU)",
      value: (funnelDistribution.mofu / 100) * totalBudget
    },
    {
      name: "التحويل (BOFU)",
      value: (funnelDistribution.bofu / 100) * totalBudget
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FunnelIcon className="h-5 w-5" />
            توزيع ميزانية القمع التسويقي
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartThemeProvider>
            <div className="h-80 w-full">
              <ModernPieChart
                data={funnelChartData}
                colorScheme="primary"
                formatter={(value) => formatCurrency(value)}
              />
            </div>
          </ChartThemeProvider>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>تفاصيل توزيع الميزانية</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span>الميزانية الإجمالية:</span>
                <span className="font-medium">{formatCurrency(totalBudget)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>ميزانية الوعي (TOFU):</span>
                <span className="font-medium">{formatCurrency((funnelDistribution.tofu / 100) * totalBudget)} ({funnelDistribution.tofu}%)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>ميزانية الاهتمام (MOFU):</span>
                <span className="font-medium">{formatCurrency((funnelDistribution.mofu / 100) * totalBudget)} ({funnelDistribution.mofu}%)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>ميزانية التحويل (BOFU):</span>
                <span className="font-medium">{formatCurrency((funnelDistribution.bofu / 100) * totalBudget)} ({funnelDistribution.bofu}%)</span>
              </div>
            </div>

            <div className="pt-4">
              <h3 className="font-medium mb-2">النتائج المتوقعة لكل مرحلة</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>الوعي: زيادة الوصول وبناء الوعي بالعلامة التجارية</li>
                <li>الاهتمام: زيادة التفاعل مع المحتوى وبناء الثقة</li>
                <li>التحويل: زيادة المبيعات وتحقيق العائد على الاستثمار</li>
              </ul>
            </div>

            <div className="pt-4">
              <h3 className="font-medium mb-2">المقاييس الرئيسية لكل مرحلة</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>الوعي: الوصول، الانطباعات، مشاهدات الفيديو</li>
                <li>الاهتمام: معدل النقر، وقت البقاء، التفاعل مع المحتوى</li>
                <li>التحويل: معدل التحويل، تكلفة الاكتساب، قيمة العميل</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
