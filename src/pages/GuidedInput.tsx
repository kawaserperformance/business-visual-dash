
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { BusinessParams } from "@/utils/calculationUtils";
import { useNavigate } from "react-router-dom";

export default function GuidedInput() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = React.useState(1);
  const [params, setParams] = React.useState<Partial<BusinessParams>>({
    marketingCosts: {
      advertisingCostPercentage: 0,
      advertisingTaxRate: 0,
      contentProductionCost: 0,
      influencerCost: 0,
      marketingTeamCost: 0
    }
  });

  const questions = [
    {
      id: "monthlyUnits",
      question: "كم عدد الوحدات التي تتوقع إنتاجها شهرياً؟",
      helper: "هذا يساعدنا في حساب التكاليف والإيرادات المتوقعة",
    },
    {
      id: "unitDirectCost",
      question: "ما هي تكلفة إنتاج الوحدة الواحدة؟",
      helper: "التكلفة المباشرة لإنتاج وحدة واحدة من المنتج",
    },
    {
      id: "monthlyFixedCost",
      question: "ما هي التكاليف الثابتة الشهرية؟",
      helper: "مثل الإيجارات والرواتب الثابتة",
    },
    {
      id: "profitMargin",
      question: "ما هو هامش الربح المستهدف؟",
      helper: "نسبة من 0 إلى 1 (مثال: 0.3 تعني 30%)",
    },
    {
      id: "marketingCosts.advertisingCostPercentage",
      question: "ما هي نسبة ميزانية الإعلانات من المبيعات؟",
      helper: "النسبة المئوية من إجمالي المبيعات (مثال: 10 تعني 10%)",
    },
  ];

  const handleNext = () => {
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      // Save data to localStorage for persistence between pages
      const existingData = localStorage.getItem('businessParams');
      const businessParams = existingData ? JSON.parse(existingData) : {};
      
      // Merge new params with existing data
      const updatedParams = {
        ...businessParams,
        ...params
      };
      
      // Save updated params
      localStorage.setItem('businessParams', JSON.stringify(updatedParams));
      
      toast({
        title: "تم إدخال البيانات بنجاح",
        description: "يمكنك الآن مشاهدة التحليل في لوحة القيادة",
      });
      
      // Navigate to dashboard after successful data submission
      // Use setTimeout to ensure toast is visible before navigation
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    }
  };

  const currentQuestion = questions[step - 1];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      
      if (parent === 'marketingCosts') {
        setParams(prev => ({
          ...prev,
          marketingCosts: {
            ...prev.marketingCosts,
            [child]: parseFloat(value) || 0
          }
        }));
      } else {
        // Handle other nested objects if needed in the future
        setParams(prev => {
          // Create a type-safe way to handle the parent object
          const parentObj = prev[parent as keyof typeof prev];
          if (parentObj && typeof parentObj === 'object') {
            return {
              ...prev,
              [parent]: {
                ...parentObj,
                [child]: parseFloat(value) || 0
              }
            };
          }
          return prev;
        });
      }
    } else {
      setParams({
        ...params,
        [name]: parseFloat(value) || 0,
      });
    }
  };

  const getInputValue = (): string => {
    if (currentQuestion.id.includes('.')) {
      const [parent, child] = currentQuestion.id.split('.');
      
      if (parent === 'marketingCosts' && params.marketingCosts) {
        return String(params.marketingCosts[child as keyof typeof params.marketingCosts] || '');
      }
      
      return '';
    }
    return String(params[currentQuestion.id as keyof typeof params] || '');
  };

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>إدخال بيانات المشروع</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="text-lg font-medium">{currentQuestion.question}</div>
            <p className="text-sm text-muted-foreground">{currentQuestion.helper}</p>
            <div className="space-y-2">
              <Label htmlFor={currentQuestion.id}>القيمة</Label>
              <Input
                id={currentQuestion.id}
                name={currentQuestion.id}
                type="number"
                value={getInputValue()}
                onChange={handleInputChange}
                className="text-left"
                dir="ltr"
              />
            </div>
          </div>
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
            >
              السابق
            </Button>
            <Button onClick={handleNext}>
              {step === questions.length ? "إنهاء" : "التالي"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
