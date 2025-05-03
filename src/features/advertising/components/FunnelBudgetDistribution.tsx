
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FunnelIcon, AlertCircle } from "lucide-react";
import { formatCurrency } from "@/utils/calculationUtils";

interface FunnelStage {
  name: string;
  label: string;
  percentage: number;
  budget: number;
  color: string;
  description: string;
}

interface FunnelBudgetDistributionProps {
  totalBudget: number;
  funnelDistribution: {
    tofu: number;
    mofu: number;
    bofu: number;
  };
  onDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  validationError?: string | null;
}

export const FunnelBudgetDistribution: React.FC<FunnelBudgetDistributionProps> = ({
  totalBudget,
  funnelDistribution,
  onDistributionChange,
  validationError
}) => {
  const totalPercentage = funnelDistribution.tofu + funnelDistribution.mofu + funnelDistribution.bofu;

  const funnelStages: FunnelStage[] = [
    {
      name: "tofu",
      label: "الوعي (TOFU)",
      percentage: funnelDistribution.tofu,
      budget: (funnelDistribution.tofu / 100) * totalBudget,
      color: "bg-purple-500",
      description: "أعلى القمع - التوعية بالعلامة التجارية والوصول للجمهور"
    },
    {
      name: "mofu",
      label: "الاهتمام (MOFU)",
      percentage: funnelDistribution.mofu,
      budget: (funnelDistribution.mofu / 100) * totalBudget,
      color: "bg-green-500",
      description: "وسط القمع - بناء العلاقات وتثقيف الجمهور"
    },
    {
      name: "bofu",
      label: "التحويل (BOFU)",
      percentage: funnelDistribution.bofu,
      budget: (funnelDistribution.bofu / 100) * totalBudget,
      color: "bg-amber-500",
      description: "أسفل القمع - دفع الجمهور لاتخاذ إجراء (شراء/تحويل)"
    }
  ];

  const handlePercentageChange = (stage: "tofu" | "mofu" | "bofu", value: number) => {
    const percentage = Math.max(0, Math.min(100, value));
    onDistributionChange(stage, percentage);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <FunnelIcon className="h-5 w-5" />
          <span>توزيع القمع التسويقي</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {validationError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4 ml-2" />
            <AlertDescription>{validationError}</AlertDescription>
          </Alert>
        )}
        
        <div className="flex items-center justify-between text-sm">
          <span>النسبة المخصصة:</span>
          <span className={`font-medium ${totalPercentage !== 100 ? "text-red-500" : "text-green-500"}`}>
            {totalPercentage}%
          </span>
        </div>

        <div className="h-6 w-full rounded-full overflow-hidden bg-gray-100 flex">
          {funnelStages.map((stage) => (
            <div
              key={stage.name}
              className={`${stage.color} h-full`}
              style={{ width: `${stage.percentage}%` }}
              title={`${stage.label}: ${stage.percentage}%`}
            />
          ))}
        </div>

        <div className="space-y-6 pt-2">
          {funnelStages.map((stage) => (
            <div key={stage.name} className="space-y-2">
              <div className="flex items-center">
                <div className={`h-3 w-3 rounded-full ${stage.color} mr-2`} />
                <Label htmlFor={`${stage.name}-percentage`} className="text-base font-medium">
                  {stage.label}
                </Label>
              </div>
              
              <p className="text-sm text-muted-foreground">{stage.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-sm">النسبة:</span>
                    <span className="text-sm font-medium">{stage.percentage}%</span>
                  </div>
                  <Input
                    id={`${stage.name}-percentage`}
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={stage.percentage}
                    onChange={(e) => handlePercentageChange(stage.name as "tofu" | "mofu" | "bofu", Number(e.target.value))}
                  />
                </div>
                
                <div className="flex justify-between items-center px-2 py-1 bg-muted rounded-md">
                  <span className="text-sm">الميزانية:</span>
                  <span className="font-medium">{formatCurrency(stage.budget)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Separator className="my-4" />

        <div className="space-y-1">
          <Label className="text-base">معلومات القمع التسويقي</Label>
          <ul className="space-y-1 list-disc list-inside text-sm text-muted-foreground pt-2">
            <li>TOFU (Top Of Funnel) - استراتيجيات لزيادة الوعي بالعلامة التجارية وجذب جمهور جديد</li>
            <li>MOFU (Middle Of Funnel) - استراتيجيات لبناء العلاقة مع الجمهور وتثقيفه حول منتجاتك/خدماتك</li>
            <li>BOFU (Bottom Of Funnel) - استراتيجيات لتحويل الجمهور المهتم إلى عملاء</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
