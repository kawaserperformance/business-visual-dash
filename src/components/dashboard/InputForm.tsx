import React, { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { BusinessParams } from "@/utils/calculationUtils";
import { useBusinessContext } from "@/contexts/BusinessContext";

interface InputFormProps {
  businessParams?: BusinessParams;
  onUpdateParams?: (params: BusinessParams) => void;
}

export function InputForm({ businessParams: externalParams, onUpdateParams }: InputFormProps = {}) {
  const { toast } = useToast();
  const { businessParams: contextParams, updateBusinessParams, saveAllData } = useBusinessContext();
  const [localParams, setLocalParams] = React.useState<BusinessParams>(externalParams || contextParams);

  // Update local params when params change from props or context
  useEffect(() => {
    setLocalParams(externalParams || contextParams);
  }, [externalParams, contextParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Parse the path using dot notation (e.g., "marketingCosts.advertisingCost")
    const path = name.split(".");
    
    if (path.length === 1) {
      setLocalParams((prev) => ({
        ...prev,
        [name]: parseFloat(value) || 0,
      }));
    } else if (path.length === 2 && path[0] === "marketingCosts") {
      setLocalParams((prev) => ({
        ...prev,
        marketingCosts: {
          ...prev.marketingCosts,
          [path[1]]: parseFloat(value) || 0,
        },
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // If external update handler provided, use it
    if (onUpdateParams) {
      onUpdateParams(localParams);
    } else {
      // Otherwise update via context
      updateBusinessParams(localParams);
      toast({
        title: "تم تحديث البيانات",
        description: "تم تحديث حسابات المشروع بنجاح وتطبيق التغييرات على جميع التقارير.",
      });
      
      // Save data to database
      saveAllData();
    }
  };

  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>بيانات المشروع</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Tabs defaultValue="production">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="production">بيانات الإنتاج</TabsTrigger>
              <TabsTrigger value="costs">التكاليف</TabsTrigger>
              <TabsTrigger value="marketing">التسويق</TabsTrigger>
            </TabsList>
            
            <TabsContent value="production" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyUnits">عدد الوحدات المتوقع إنتاجها شهرياً</Label>
                  <Input
                    id="monthlyUnits"
                    name="monthlyUnits"
                    type="number"
                    value={localParams.monthlyUnits}
                    onChange={handleInputChange}
                    min="1"
                    className="text-left"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unitDirectCost">تكلفة إنتاج المنتج المباشرة (متوسط الوحدة)</Label>
                  <Input
                    id="unitDirectCost"
                    name="unitDirectCost"
                    type="number"
                    value={localParams.unitDirectCost}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    className="text-left"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profitMargin">هامش الربح المتوقع</Label>
                  <Input
                    id="profitMargin"
                    name="profitMargin"
                    type="number"
                    value={localParams.profitMargin}
                    onChange={handleInputChange}
                    min="0"
                    max="1"
                    step="0.01"
                    className="text-left"
                    dir="ltr"
                  />
                  <p className="text-xs text-muted-foreground">قيمة بين 0 و 1 (مثال: 0.3 تعني 30%)</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="variableCostMargin">هامش التكلفة المتغيرة لإنتاج كل قطعة جديدة</Label>
                  <Input
                    id="variableCostMargin"
                    name="variableCostMargin"
                    type="number"
                    value={localParams.variableCostMargin}
                    onChange={handleInputChange}
                    min="0"
                    max="1"
                    step="0.01"
                    className="text-left"
                    dir="ltr"
                  />
                  <p className="text-xs text-muted-foreground">قيمة بين 0 و 1 (مثال: 0.1 تعني 10%)</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="costs" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyFixedCost">التكلفة الثابتة الشهرية</Label>
                  <Input
                    id="monthlyFixedCost"
                    name="monthlyFixedCost"
                    type="number"
                    value={localParams.monthlyFixedCost}
                    onChange={handleInputChange}
                    min="0"
                    className="text-left"
                    dir="ltr"
                  />
                  <p className="text-xs text-muted-foreground">الإيجارات، المرتبات الثابتة، إلخ</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="marketing" className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.advertisingCostPercentage">نسبة الإعلانات من المبيعات (%)</Label>
                  <Input
                    id="marketingCosts.advertisingCostPercentage"
                    name="marketingCosts.advertisingCostPercentage"
                    type="number"
                    value={localParams.marketingCosts.advertisingCostPercentage}
                    onChange={handleInputChange}
                    min="0"
                    className="text-left"
                    dir="ltr"
                  />
                  <p className="text-xs text-muted-foreground">النسبة المئوية من المبيعات (مثال: 10 تعني 10%)</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.advertisingTaxRate">معدل ضريبة الإعلانات</Label>
                  <Input
                    id="marketingCosts.advertisingTaxRate"
                    name="marketingCosts.advertisingTaxRate"
                    type="number"
                    value={localParams.marketingCosts.advertisingTaxRate}
                    onChange={handleInputChange}
                    min="0"
                    max="1"
                    step="0.01"
                    className="text-left"
                    dir="ltr"
                  />
                  <p className="text-xs text-muted-foreground">قيمة بين 0 و 1 (مثال: 0.14 تعني 14%)</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.contentProductionCost">تكلفة إنتاج المحتوى</Label>
                  <Input
                    id="marketingCosts.contentProductionCost"
                    name="marketingCosts.contentProductionCost"
                    type="number"
                    value={localParams.marketingCosts.contentProductionCost}
                    onChange={handleInputChange}
                    min="0"
                    className="text-left"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.influencerCost">تكلفة المؤثرين</Label>
                  <Input
                    id="marketingCosts.influencerCost"
                    name="marketingCosts.influencerCost"
                    type="number"
                    value={localParams.marketingCosts.influencerCost}
                    onChange={handleInputChange}
                    min="0"
                    className="text-left"
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.marketingTeamCost">تكاليف تشغيل فريق التسويق</Label>
                  <Input
                    id="marketingCosts.marketingTeamCost"
                    name="marketingCosts.marketingTeamCost"
                    type="number"
                    value={localParams.marketingCosts.marketingTeamCost}
                    onChange={handleInputChange}
                    min="0"
                    className="text-left"
                    dir="ltr"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 flex justify-end">
            <Button type="submit">تحديث الحسابات وحفظ البيانات</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
