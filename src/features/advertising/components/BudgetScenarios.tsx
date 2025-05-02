
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GitCompare, Save, Trash2 } from "lucide-react";
import { Scenario } from "../types";
import { toast } from "@/components/ui/sonner";
import { InfoTooltip } from "@/components/ui/info-tooltip";
import { useNavigate } from "react-router-dom";

interface BudgetScenariosProps {
  scenarios: Scenario[];
  currentScenario: string;
  loadScenario: (scenario: Scenario) => void;
  saveCurrentScenario: (name: string) => void;
  deleteScenario: (id: string) => void;
  planName: string;
  setPlanName: (name: string) => void;
}

export const BudgetScenarios: React.FC<BudgetScenariosProps> = ({
  scenarios,
  currentScenario,
  loadScenario,
  saveCurrentScenario,
  deleteScenario,
  planName,
  setPlanName
}) => {
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const navigate = useNavigate();

  const handleSave = () => {
    if (!planName.trim()) {
      toast.error("الرجاء إدخال اسم للخطة");
      return;
    }
    
    if (scenarios.some(s => s.name === planName && s.name !== currentScenario)) {
      toast.error("يوجد خطة بنفس الاسم بالفعل، الرجاء اختيار اسم آخر");
      return;
    }
    
    saveCurrentScenario(planName);
  };
  
  const handleSaveAndReturn = () => {
    if (!planName.trim()) {
      toast.error("الرجاء إدخال اسم للخطة");
      return;
    }
    
    if (scenarios.some(s => s.name === planName && s.name !== currentScenario)) {
      toast.error("يوجد خطة بنفس الاسم بالفعل، الرجاء اختيار اسم آخر");
      return;
    }
    
    saveCurrentScenario(planName);
    toast.success("تم حفظ السيناريو بنجاح، جاري العودة للوحة التحكم...");
    
    setTimeout(() => {
      navigate("/marketing");
    }, 1500);
  };
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <GitCompare className="h-5 w-5" />
          السيناريوهات المحفوظة
          <InfoTooltip content="قم بحفظ سيناريوهات مختلفة لتوزيع الميزانية ومقارنتها لاختيار الأفضل لعملك" />
        </CardTitle>
        <div className="flex items-center gap-2">
          <Input
            placeholder="اسم الخطة"
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            className="w-40 h-8 text-sm"
          />
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleSave} 
            className="gap-1"
          >
            <Save className="h-4 w-4" />
            حفظ
          </Button>
          <Button 
            size="sm" 
            variant="default" 
            onClick={handleSaveAndReturn} 
            className="gap-1"
          >
            <Save className="h-4 w-4" />
            حفظ والعودة
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {scenarios.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {scenarios.map((scenario) => (
              <Card 
                key={scenario.id || scenario.name} 
                className={`cursor-pointer hover:bg-secondary/5 transition-colors ${
                  scenario.name === currentScenario ? "border-primary bg-secondary/10" : ""
                }`}
              >
                <CardContent className="p-4 flex justify-between">
                  <div
                    className="flex-1"
                    onClick={() => loadScenario(scenario)}
                  >
                    <div className="font-medium">{scenario.name}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      الميزانية: {scenario.budget.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      عدد الأهداف: {scenario.rows.filter(r => r.isActive).length}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteScenario(scenario.id || scenario.name);
                    }}
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground hover:text-red-500" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>لا توجد سيناريوهات محفوظة</p>
            <p className="text-sm mt-2">قم بحفظ خطة ميزانيتك الحالية للمقارنة في المستقبل</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
