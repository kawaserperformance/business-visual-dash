
import React from "react";
import { Card } from "@/components/ui/card";
import { formatCurrency } from "@/utils/calculationUtils";
import { BusinessInformation } from "@/types/business-info";
import { BriefcaseIcon, LineChartIcon, TrendingUpIcon, PercentIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useBusinessContext } from "@/contexts/BusinessContext";

interface CostsHeaderProps {
  isUsingStoredData: boolean;
  businessInfo: BusinessInformation | null;
}

export function CostsHeader({ isUsingStoredData, businessInfo }: CostsHeaderProps) {
  const { calculationResults: results } = useBusinessContext();

  // تعيين العنوان الرئيسي بناءً على بيانات النشاط التجاري
  const businessName = businessInfo?.basicInfo.businessName || "النشاط التجاري";

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 md:gap-0">
        <div>
          <h1 className="text-xl md:text-2xl lg:text-3xl font-bold">تحليل التكاليف</h1>
          <p className="text-muted-foreground text-sm md:text-base">
            {isUsingStoredData ? `${businessName} - تحليل شامل للتكاليف والعائد على الاستثمار` : "قم بإدخال بيانات النشاط التجاري لعرض تحليل أكثر دقة"}
          </p>
        </div>
        
        {!isUsingStoredData && (
          <Link to="/business-info">
            <Button>
              استكمال بيانات النشاط
            </Button>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 flex flex-row items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <LineChartIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">نقطة التعادل</p>
            <p className="text-xl font-bold">{formatCurrency(results.breakEvenRevenue)}</p>
            <p className="text-xs text-muted-foreground">{Math.round(results.breakEvenUnits)} وحدة</p>
          </div>
        </Card>
        
        <Card className="p-4 flex flex-row items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
            <TrendingUpIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">العائد على الاستثمار</p>
            <p className="text-xl font-bold">{results.roi.toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground">
              {results.paybackPeriodMonths < 36 
                ? `استرداد الاستثمار خلال ${Math.ceil(results.paybackPeriodMonths)} شهر`
                : "فترة استرداد طويلة"}
            </p>
          </div>
        </Card>
        
        <Card className="p-4 flex flex-row items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
            <PercentIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">هامش الأمان</p>
            <p className="text-xl font-bold">{(results.marginOfSafetyPercentage || 0).toFixed(1)}%</p>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(results.marginOfSafetyRevenue || 0)} ريال
            </p>
          </div>
        </Card>
        
        <Card className="p-4 flex flex-row items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
            <BriefcaseIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">الربح الشهري</p>
            <p className="text-xl font-bold">{formatCurrency(results.monthlyProfit)}</p>
            <p className="text-xs text-muted-foreground">
              {results.monthlyProfit > 0 ? "ربح" : "خسارة"}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
