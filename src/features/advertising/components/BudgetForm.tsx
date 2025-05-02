
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { InfoTooltip } from "@/components/ui/info-tooltip";
import { Calculator, Download, Languages, Save } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { SavePlanDialog } from "./SavePlanDialog";
import { useNavigate } from "react-router-dom";

interface BudgetFormProps {
  totalBudget: number;
  setTotalBudget: (value: number) => void;
  totalPercentage: number;
  saveBudgetPlan: () => void;
  resetPlan: () => void;
  exportPDF: (language: "ar" | "en") => void;
  simulatedBudget: number;
  setSimulatedBudget: (value: number) => void;
  planName: string;
  setPlanName: (value: string) => void;
  scenarios?: any[];
}

export const BudgetForm: React.FC<BudgetFormProps> = ({
  totalBudget,
  setTotalBudget,
  totalPercentage,
  saveBudgetPlan,
  resetPlan,
  exportPDF,
  simulatedBudget,
  setSimulatedBudget,
  planName,
  setPlanName,
  scenarios = []
}) => {
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const navigate = useNavigate();

  // Check if a scenario with this name already exists
  const scenarioExists = scenarios.some(s => s && s.name === planName);

  const handleSavePlan = () => {
    saveBudgetPlan();
  };

  const handleSavePlanAndReturn = () => {
    saveBudgetPlan();
    toast.success("تم حفظ الخطة بنجاح، جاري العودة للوحة التحكم...");
    
    // Give time for the toast to be visible before navigating
    setTimeout(() => {
      navigate("/marketing");
    }, 1500);
  };

  return (
    <>
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">أداة توزيع ميزانية الإعلانات واستراتيجية التسويق</h2>
        <div className="flex items-baseline gap-2">
          <p className="text-muted-foreground">قم بتوزيع ميزانيتك الإعلانية على مختلف المنصات وتحليل التأثير المتوقع في كل مرحلة من مراحل المسار التسويقي</p>
          <InfoTooltip content={
            <div className="space-y-2">
              <p>هذه الأداة تساعدك على:</p>
              <ul className="list-disc list-inside">
                <li>توزيع الميزانية الإعلانية بين المنصات المختلفة</li>
                <li>تخصيص ميزانية لكل مرحلة من مراحل المسار التسويقي</li>
                <li>تقدير النتائج المتوقعة من الإنفاق الإعلاني</li>
                <li>الحصول على توصيات لتحسين أداء حملاتك الإعلانية</li>
              </ul>
              <p className="mt-2 font-medium">لمعرفة كيفية استخدام الأداة، يمكنك زيارة <a href="/how-to-use" className="text-primary underline">دليل الاستخدام</a></p>
            </div>
          } />
        </div>
      </div>
      
      <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-border/50">
        <div className="grid md:grid-cols-2 items-center">
          <div className="space-y-4 p-6">
            <h3 className="text-xl font-medium">خطة تسويقية ذكية لزيادة العائد على الاستثمار</h3>
            <p className="text-muted-foreground">
              وزع ميزانيتك بذكاء على المنصات الرقمية المختلفة واحصل على توصيات مخصصة
              لتحسين حملاتك وزيادة معدل التحويل في كل مرحلة من مراحل المسار التسويقي.
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center text-sm">
                <div className="h-4 w-4 ml-1 text-primary">✓</div>
                <span>توزيع ذكي للميزانية</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="h-4 w-4 ml-1 text-primary">✓</div>
                <span>استراتيجيات مخصصة</span>
              </div>
              <div className="flex items-center text-sm">
                <div className="h-4 w-4 ml-1 text-primary">✓</div>
                <span>تحليل الأداء</span>
              </div>
            </div>
          </div>
          <div className="p-6 hidden md:block">
            <img 
              src="/digital_marketing.jpg" 
              alt="التسويق الرقمي" 
              className="rounded-lg shadow-lg max-h-64 object-cover mx-auto"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 justify-between items-center">
        <div className="space-x-2 rtl:space-x-reverse">
          <Button onClick={() => setSaveDialogOpen(true)} variant="outline" className="gap-2">
            <Save size={16} />
            حفظ الخطة
          </Button>
          <Button onClick={() => exportPDF("ar")} variant="outline" className="gap-2">
            <Download size={16} />
            تصدير PDF (عربي)
          </Button>
          <Button onClick={() => exportPDF("en")} variant="outline" className="gap-2">
            <Languages size={16} />
            تصدير PDF (إنجليزي)
          </Button>
          <Button onClick={resetPlan} variant="outline" className="gap-2 border-red-200 hover:border-red-300">
            <Calculator size={16} />
            إعادة تعيين
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            تحديد الميزانية وتوزيعها على المنصات
            <InfoTooltip content="حدد الميزانية الإجمالية التي ترغب بتخصيصها للإعلانات، ثم وزعها على المنصات المختلفة" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="planName">اسم الخطة</Label>
                <Input
                  id="planName"
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                  placeholder="أدخل اسماً للخطة الإعلانية"
                  className="max-w-xs"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="totalBudget">الميزانية الإجمالية</Label>
                <Input
                  id="totalBudget"
                  type="number"
                  min={1000}
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(Number(e.target.value))}
                  className="max-w-xs"
                />
              </div>
            </div>
            
            <div className="pt-2">
              <div className="flex items-center gap-2">
                <Label className="text-sm font-medium pb-1 block">محاكاة تأثير تغيير الميزانية:</Label>
                <InfoTooltip content="استخدم شريط التمرير لمحاكاة تأثير زيادة أو تقليل الميزانية الإجمالية على النتائج المتوقعة" />
              </div>
              <Slider
                defaultValue={[totalBudget]}
                max={500000}
                step={10000}
                value={[simulatedBudget]}
                onValueChange={(value) => setSimulatedBudget(value[0])}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground pt-1">
                <span>100,000</span>
                <span>300,000</span>
                <span>500,000</span>
              </div>
            </div>
            {simulatedBudget !== totalBudget && (
              <Button 
                size="sm" 
                onClick={() => setTotalBudget(simulatedBudget)}
                className="w-full mt-2"
              >
                تطبيق الميزانية المقترحة: {simulatedBudget.toLocaleString()}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <SavePlanDialog
        open={saveDialogOpen}
        onOpenChange={setSaveDialogOpen}
        planName={planName}
        setPlanName={setPlanName}
        onSave={handleSavePlan}
        onSaveAndReturn={handleSavePlanAndReturn}
        scenarioExists={scenarioExists}
      />
    </>
  );
};
