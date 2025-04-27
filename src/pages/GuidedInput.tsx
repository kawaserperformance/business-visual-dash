
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { BusinessParams } from "@/utils/calculationUtils";

export default function GuidedInput() {
  const { toast } = useToast();
  const [step, setStep] = React.useState(1);
  const [params, setParams] = React.useState<Partial<BusinessParams>>({});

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
  ];

  const handleNext = () => {
    if (step < questions.length) {
      setStep(step + 1);
    } else {
      toast({
        title: "تم إدخال البيانات بنجاح",
        description: "يمكنك الآن مشاهدة التحليل في لوحة القيادة",
      });
    }
  };

  const currentQuestion = questions[step - 1];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParams({
      ...params,
      [currentQuestion.id]: parseFloat(e.target.value) || 0,
    });
  };

  // Fix the TypeScript error by ensuring we get a string or number
  const getInputValue = (): string => {
    const value = params[currentQuestion.id as keyof typeof params];
    // Return empty string if undefined, or convert to string if it's a number
    return value === undefined ? "" : String(value);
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
