import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Filter } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { formatCurrency } from "@/utils/calculationUtils";

interface FunnelBudgetDistributionProps {
  totalBudget: number;
  funnelDistribution: {
    tofu: number;
    mofu: number;
    bofu: number;
  };
  onDistributionChange: (stage: "tofu" | "mofu" | "bofu", value: number) => void;
  validationError: string | null;
}

export const FunnelBudgetDistribution: React.FC<FunnelBudgetDistributionProps> = ({
  totalBudget,
  funnelDistribution,
  onDistributionChange,
  validationError
}) => {
  const handleSliderChange = (stage: "tofu" | "mofu" | "bofu") => (value: number[]) => {
    onDistributionChange(stage, value[0]);
  };

  const calculateRemaining = () => {
    return 100 - funnelDistribution.tofu - funnelDistribution.mofu - funnelDistribution.bofu;
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>توزيع الميزانية على مراحل القمع التسويقي</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {validationError && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{validationError}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="tofu">مرحلة الوعي (TOFU)</label>
              <span>{funnelDistribution.tofu}%</span>
            </div>
            <Slider
              id="tofu"
              max={100}
              step={1}
              value={[funnelDistribution.tofu]}
              onValueChange={handleSliderChange("tofu")}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="mofu">مرحلة الاهتمام (MOFU)</label>
              <span>{funnelDistribution.mofu}%</span>
            </div>
            <Slider
              id="mofu"
              max={100}
              step={1}
              value={[funnelDistribution.mofu]}
              onValueChange={handleSliderChange("mofu")}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="bofu">مرحلة القرار (BOFU)</label>
              <span>{funnelDistribution.bofu}%</span>
            </div>
            <Slider
              id="bofu"
              max={100}
              step={1}
              value={[funnelDistribution.bofu]}
              onValueChange={handleSliderChange("bofu")}
            />
          </div>

          <div>
            <p>
              الميزانية الكلية: {formatCurrency(totalBudget)}
            </p>
            <p className="text-muted-foreground text-sm">
              تعديل النسب سيؤثر على الميزانية المخصصة لكل مرحلة.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
