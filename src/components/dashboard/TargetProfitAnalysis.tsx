import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  BusinessParams, 
  CalculationResults, 
  formatCurrency 
} from "@/utils/calculationUtils";
import { Calculator, Target } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ModernProgress } from "@/components/ui/modern-progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { logActivity } from "@/services/activityService";

interface TargetProfitAnalysisProps {
  businessParams: BusinessParams;
  results: CalculationResults;
  updateBusinessParams: (params: Partial<BusinessParams>) => void;
}

export function TargetProfitAnalysis({
  businessParams,
  results,
  updateBusinessParams
}: TargetProfitAnalysisProps) {
  const [targetProfit, setTargetProfit] = useState<number>(
    businessParams.targetProfit || results.monthlyProfit * 1.5
  );
  const [isUpdating, setIsUpdating] = useState(false);
  
  // Update local state when businessParams change
  useEffect(() => {
    if (businessParams.targetProfit !== undefined) {
      setTargetProfit(businessParams.targetProfit);
    }
  }, [businessParams.targetProfit]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    if (!isNaN(newValue)) {
      setTargetProfit(newValue);
    }
  };

  const handleCalculate = async () => {
    setIsUpdating(true);
    updateBusinessParams({ targetProfit: targetProfit });
    
    // Log the activity
    await logActivity({
      action_type: "target_profit_calculated",
      title: "تحليل الربح المستهدف",
      description: `تم تحديد الربح المستهدف: ${formatCurrency(targetProfit)}`,
      related_data: {
        targetProfit,
        requiredUnits: results.targetProfitUnits
      }
    });
    
    // Set a small delay for visual feedback
    setTimeout(() => {
      setIsUpdating(false);
    }, 500);
  };

  const getProgressValue = () => {
    if (!results.targetProfitUnits || results.targetProfitUnits <= 0) return 0;
    return Math.min(100, (businessParams.monthlyUnits / results.targetProfitUnits) * 100);
  };

  const progressValue = getProgressValue();
  const targetUnitsGap = results.targetProfitUnits && results.targetProfitUnits > businessParams.monthlyUnits
    ? results.targetProfitUnits - businessParams.monthlyUnits
    : 0;
  
  const isAchievable = results.targetProfitUnits ? businessParams.monthlyUnits >= results.targetProfitUnits : false;
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          تحليل الربح المستهدف
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="targetProfit">الربح الشهري المستهدف (ريال)</Label>
              <div className="flex space-x-2 rtl:space-x-reverse">
                <Input
                  id="targetProfit"
                  type="number"
                  value={targetProfit}
                  onChange={handleInputChange}
                  min={0}
                />
                <Button 
                  onClick={handleCalculate}
                  disabled={isUpdating}
                >
                  <Calculator className="ml-2 h-4 w-4" />
                  احسب
                </Button>
              </div>
            </div>
            
            {results.targetProfitUnits && (
              <div className="space-y-3">
                <div>
                  <Label>عدد الوحدات المطلوبة لتحقيق الربح المستهدف</Label>
                  <div className="text-2xl font-bold mt-1">
                    {Math.ceil(results.targetProfitUnits).toLocaleString()} وحدة
                  </div>
                </div>
                
                <div>
                  <Label>الإيرادات اللازمة لتحقيق الربح المستهدف</Label>
                  <div className="text-xl font-bold mt-1">
                    {formatCurrency(results.targetProfitRevenue || 0)}
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="space-y-4">
            <div>
              <Label className="flex justify-between">
                <span>تقدمك نحو تحقيق الهدف</span>
                <span>{progressValue.toFixed(1)}%</span>
              </Label>
              <ModernProgress 
                value={progressValue} 
                className="mt-2 h-4" 
                variant={isAchievable ? "success" : "default"}
              />
            </div>
            
            {results.targetProfitUnits && (
              <div className="pt-2">
                {isAchievable ? (
                  <Alert className="bg-green-50 border-green-200">
                    <AlertDescription className="text-green-800">
                      <Badge className="bg-green-500 mb-1">تم تحقيق الهدف</Badge>
                      <div className="mt-1">
                        أنت تتجاوز الهدف بـ {(businessParams.monthlyUnits - results.targetProfitUnits).toFixed(0)} وحدة وبإيرادات إضافية قدرها {formatCurrency((businessParams.monthlyUnits - results.targetProfitUnits) * results.sellingPrice)}
                      </div>
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Alert className="bg-amber-50 border-amber-200">
                    <AlertDescription className="text-amber-800">
                      <Badge className="bg-amber-500 mb-1">لم يتم تحقيق الهدف بعد</Badge>
                      <div className="mt-1">
                        تحتاج إلى {targetUnitsGap.toFixed(0)} وحدة إضافية لتحقيق الربح المستهدف، أو زيادة السعر أو تخفيض التكاليف.
                      </div>
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}
            
            <Separator className="my-2" />
            
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">الوحدات الحالية: </span>
                <span className="font-semibold">{businessParams.monthlyUnits.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">الربح الحالي: </span>
                <span className="font-semibold">{formatCurrency(results.monthlyProfit)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">هامش المساهمة للوحدة: </span>
                <span className="font-semibold">{formatCurrency(results.contributionMarginPerUnit)}</span>
              </div>
              <div>
                <span className="text-muted-foreground">نقطة التعادل: </span>
                <span className="font-semibold">{Math.ceil(results.breakEvenUnits).toLocaleString()} وحدة</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
