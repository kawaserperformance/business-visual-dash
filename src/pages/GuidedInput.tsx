
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { notification } from '@/utils/notification';

export default function GuidedInput() {
  const navigate = useNavigate();
  const { updateBusinessParams, businessParams } = useBusinessContext();
  
  // Initialize with current business params or defaults
  const initialParams = {
    monthlyUnits: businessParams.monthlyUnits || 1000,
    unitDirectCost: businessParams.unitDirectCost || 3500,
    monthlyFixedCost: businessParams.monthlyFixedCost || 60000,
    profitMarginPercent: businessParams.profitMarginPercent || 30,
    variableCostPercent: businessParams.variableCostPercent || 10,
    initialInvestment: businessParams.initialInvestment || 500000,
    marketingCosts: {
      marketingBudget: businessParams.marketingCosts?.marketingBudget || 120000,
      advertisingCostPercent: businessParams.marketingCosts?.advertisingCostPercent || 10,
      advertisingTaxRate: businessParams.marketingCosts?.advertisingTaxRate || 0.14,
      contentProductionCost: businessParams.marketingCosts?.contentProductionCost || 15000,
      influencerCost: businessParams.marketingCosts?.influencerCost || 30000,
      marketingTeamCost: businessParams.marketingCosts?.marketingTeamCost || 25000,
    },
    funnelDistribution: {
      tofu: businessParams.funnelDistribution?.tofu || 40,
      mofu: businessParams.funnelDistribution?.mofu || 30,
      bofu: businessParams.funnelDistribution?.bofu || 30
    }
  };
  
  const [localParams, setLocalParams] = useState(initialParams);
  const [activeTab, setActiveTab] = useState('production');
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Handle nested properties
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      
      // Ensure we have an object to spread
      const parentObj = (localParams as any)[parent] || {};
      
      setLocalParams({
        ...localParams,
        [parent]: {
          ...parentObj,
          [child]: Number(value)
        }
      });
    } else {
      setLocalParams({
        ...localParams,
        [name]: Number(value)
      });
    }
  };
  
  const handleSubmit = () => {
    try {
      // Update business params with local values
      updateBusinessParams(localParams);
      
      // Show success notification
      notification.success("تم حفظ البيانات", {
        description: "تم تحديث معلمات النشاط التجاري بنجاح"
      });
      
      // Navigate to dashboard
      navigate('/dashboard');
    } catch (error) {
      notification.error("خطأ في حفظ البيانات", {
        description: "حدث خطأ أثناء تحديث معلمات النشاط التجاري"
      });
    }
  };
  
  return (
    <div className="container mx-auto py-10">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>إدخال بيانات النشاط التجاري</CardTitle>
          <CardDescription>
            أدخل البيانات الأساسية لنشاطك التجاري لحساب نقطة التعادل والتحليلات المالية
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-3 mb-8">
              <TabsTrigger value="production">الإنتاج والمبيعات</TabsTrigger>
              <TabsTrigger value="costs">التكاليف</TabsTrigger>
              <TabsTrigger value="marketing">التسويق</TabsTrigger>
            </TabsList>
            
            <TabsContent value="production" className="space-y-4">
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
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="profitMarginPercent">هامش الربح المتوقع (%)</Label>
                  <Input
                    id="profitMarginPercent"
                    name="profitMarginPercent"
                    type="number"
                    value={localParams.profitMarginPercent}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    step="1"
                  />
                  <p className="text-xs text-muted-foreground">قيمة بين 0 و 100 (مثال: 30 تعني 30%)</p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="variableCostPercent">هامش التكلفة المتغيرة لإنتاج كل قطعة جديدة (%)</Label>
                  <Input
                    id="variableCostPercent"
                    name="variableCostPercent"
                    type="number"
                    value={localParams.variableCostPercent}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    step="1"
                  />
                  <p className="text-xs text-muted-foreground">قيمة بين 0 و 100 (مثال: 10 تعني 10%)</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="costs" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyFixedCost">التكاليف الثابتة الشهرية</Label>
                  <Input
                    id="monthlyFixedCost"
                    name="monthlyFixedCost"
                    type="number"
                    value={localParams.monthlyFixedCost}
                    onChange={handleInputChange}
                    min="0"
                    step="100"
                  />
                  <p className="text-xs text-muted-foreground">مثل الإيجار والرواتب الثابتة والمرافق</p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="initialInvestment">الاستثمار الأولي</Label>
                  <Input
                    id="initialInvestment"
                    name="initialInvestment"
                    type="number"
                    value={localParams.initialInvestment}
                    onChange={handleInputChange}
                    min="0"
                    step="1000"
                  />
                  <p className="text-xs text-muted-foreground">إجمالي رأس المال المستثمر في بدء النشاط</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="marketing" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.marketingBudget">ميزانية التسويق الشهرية</Label>
                  <Input
                    id="marketingCosts.marketingBudget"
                    name="marketingCosts.marketingBudget"
                    type="number"
                    value={localParams.marketingCosts.marketingBudget}
                    onChange={handleInputChange}
                    min="0"
                    step="100"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.advertisingCostPercent">نسبة تكلفة الإعلانات من الإيرادات (%)</Label>
                  <Input
                    id="marketingCosts.advertisingCostPercent"
                    name="marketingCosts.advertisingCostPercent"
                    type="number"
                    value={localParams.marketingCosts.advertisingCostPercent}
                    onChange={handleInputChange}
                    min="0"
                    max="100"
                    step="0.1"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.contentProductionCost">تكلفة إنتاج المحتوى الشهرية</Label>
                  <Input
                    id="marketingCosts.contentProductionCost"
                    name="marketingCosts.contentProductionCost"
                    type="number"
                    value={localParams.marketingCosts.contentProductionCost}
                    onChange={handleInputChange}
                    min="0"
                    step="100"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.influencerCost">تكلفة التسويق بالمؤثرين الشهرية</Label>
                  <Input
                    id="marketingCosts.influencerCost"
                    name="marketingCosts.influencerCost"
                    type="number"
                    value={localParams.marketingCosts.influencerCost}
                    onChange={handleInputChange}
                    min="0"
                    step="100"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.marketingTeamCost">تكلفة فريق التسويق الشهرية</Label>
                  <Input
                    id="marketingCosts.marketingTeamCost"
                    name="marketingCosts.marketingTeamCost"
                    type="number"
                    value={localParams.marketingCosts.marketingTeamCost}
                    onChange={handleInputChange}
                    min="0"
                    step="100"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="marketingCosts.advertisingTaxRate">معدل ضريبة الإعلانات (%)</Label>
                  <Input
                    id="marketingCosts.advertisingTaxRate"
                    name="marketingCosts.advertisingTaxRate"
                    type="number"
                    value={localParams.marketingCosts.advertisingTaxRate * 100}
                    onChange={(e) => {
                      const value = Number(e.target.value) / 100;
                      setLocalParams({
                        ...localParams,
                        marketingCosts: {
                          ...localParams.marketingCosts,
                          advertisingTaxRate: value
                        }
                      });
                    }}
                    min="0"
                    max="100"
                    step="0.1"
                  />
                  <p className="text-xs text-muted-foreground">أدخل النسبة المئوية (مثال: 14 تعني 14%)</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            إلغاء
          </Button>
          <Button onClick={handleSubmit}>
            حفظ وعرض النتائج
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
