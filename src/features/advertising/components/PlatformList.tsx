
import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Calculator } from "lucide-react";
import { Platform } from "../types/budget-plan";
import { AlertCircle } from "lucide-react";

interface PlatformListProps {
  platforms: Platform[];
  handlePlatformSelection: (platformId: string) => void;
  handlePercentageChange: (platformId: string, value: number) => void;
  totalPercentage: number;
  validationError: string | null;
  autoDistribute: () => void;
  totalBudget: number;
  setTotalBudget: (budget: number) => void;
  isEditing: boolean;
}

export const PlatformList: React.FC<PlatformListProps> = ({
  platforms,
  handlePlatformSelection,
  handlePercentageChange,
  totalPercentage,
  validationError,
  autoDistribute,
  totalBudget,
  setTotalBudget,
  isEditing,
}) => {
  return (
    <div className="space-y-4">
      {validationError && (
        <Alert variant="destructive" className="max-w-lg">
          <AlertTitle className="flex items-center">
            <AlertCircle className="h-4 w-4 ml-2" />
            تحذير
          </AlertTitle>
          <AlertDescription>{validationError}</AlertDescription>
        </Alert>
      )}
      
      <div className="space-y-2">
        <h3 className="text-lg font-medium">اختر المنصات وحدد النسبة المئوية من الميزانية</h3>
        <p className="text-muted-foreground text-sm">النسبة المخصصة: {totalPercentage.toFixed(1)}%</p>
      </div>
      
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {platforms.map((platform) => (
          <Card key={platform.id}>
            <CardHeader className="py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 rtl:space-x-reverse">
                  <Checkbox
                    id={`platform-${platform.id}`}
                    checked={platform.isSelected}
                    onCheckedChange={() => handlePlatformSelection(platform.id)}
                  />
                  <Label htmlFor={`platform-${platform.id}`} className="text-base font-medium">
                    {platform.name}
                  </Label>
                </div>
              </div>
            </CardHeader>
            <CardContent className="py-2">
              {platform.isSelected && (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <Label htmlFor={`percentage-${platform.id}`} className="text-sm">
                        النسبة:
                      </Label>
                      <span className="text-sm font-medium">{platform.percentage.toFixed(1)}%</span>
                    </div>
                    <Input
                      id={`percentage-${platform.id}`}
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={platform.percentage}
                      onChange={(e) => handlePercentageChange(platform.id, Number(e.target.value))}
                    />
                  </div>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>الميزانية:</span>
                      <span className="font-medium">{platform.budget.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="flex justify-end">
        <Button onClick={autoDistribute} variant="outline" className="gap-2">
          <Calculator className="h-4 w-4" />
          توزيع النسبة المتبقية تلقائياً
        </Button>
      </div>
    </div>
  );
};
