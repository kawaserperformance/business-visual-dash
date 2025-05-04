
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { BasicFields } from "./components/BasicFields";
import { AdvancedFields } from "./components/AdvancedFields";
import { FormActions } from "./components/FormActions";

// نموذج التحقق من صحة البيانات المالية
const financialFormSchema = z.object({
  monthlyFixedCost: z.coerce.number().min(0, "يجب أن تكون التكلفة الثابتة صفر أو أكثر"),
  monthlyVariableCost: z.coerce.number().min(0, "يجب أن تكون نسبة التكلفة المتغيرة صفر أو أكثر").max(100, "النسبة يجب ألا تتجاوز 100%"),
  monthlyVolume: z.coerce.number().min(0, "يجب أن يكون حجم المبيعات صفر أو أكثر"),
  unitPrice: z.coerce.number().min(0, "يجب أن يكون سعر الوحدة صفر أو أكثر"),
  initialInvestment: z.coerce.number().min(0, "يجب أن يكون الاستثمار المبدئي صفر أو أكثر"),
  marketingBudget: z.coerce.number().min(0, "يجب أن تكون ميزانية التسويق صفر أو أكثر")
});

type FinancialFormValues = z.infer<typeof financialFormSchema>;

// البيانات الافتراضية للنموذج
const defaultValues: Partial<FinancialFormValues> = {
  monthlyFixedCost: 60000,
  monthlyVariableCost: 10,  // نسبة مئوية (0-100)
  monthlyVolume: 1000,      // عدد الوحدات الشهرية
  unitPrice: 5000,          // سعر الوحدة
  initialInvestment: 500000,// الاستثمار الأولي
  marketingBudget: 120000   // ميزانية التسويق الشهرية
};

interface FinancialInputsProps {
  onSubmit: (data: any) => void;
  initialData?: any;
}

export function FinancialInputs({ onSubmit, initialData }: FinancialInputsProps) {
  const { toast } = useToast();
  const [advancedMode, setAdvancedMode] = useState(false);

  // إعداد نموذج React Hook Form مع التحقق باستخدام Zod
  const form = useForm<FinancialFormValues>({
    resolver: zodResolver(financialFormSchema),
    defaultValues: initialData || defaultValues,
  });

  const { register, handleSubmit, formState: { errors, isSubmitting } } = form;

  // معالجة تقديم النموذج
  const handleFormSubmit = (data: FinancialFormValues) => {
    try {
      // التأكد من تحويل جميع القيم إلى أرقام قبل التقديم
      const numericData = {
        monthlyFixedCost: Number(data.monthlyFixedCost),
        monthlyVariableCost: Number(data.monthlyVariableCost), // نسبة مئوية (0-100)
        monthlyVolume: Number(data.monthlyVolume),
        unitPrice: Number(data.unitPrice),
        initialInvestment: Number(data.initialInvestment),
        marketingBudget: Number(data.marketingBudget)
      };

      onSubmit(numericData);
      toast({
        title: "تم حفظ البيانات",
        description: "تم حفظ البيانات المالية بنجاح",
      });
    } catch (error) {
      console.error("خطأ في حفظ البيانات المالية:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء حفظ البيانات المالية",
        variant: "destructive",
      });
    }
  };

  const toggleAdvancedMode = () => setAdvancedMode(!advancedMode);

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="grid gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-4">
              <BasicFields 
                errors={errors} 
                register={register} 
              />
              
              <AdvancedFields 
                errors={errors} 
                register={register} 
                visible={advancedMode} 
              />
              
              <FormActions 
                isSubmitting={isSubmitting}
                onToggleAdvanced={toggleAdvancedMode}
                showAdvanced={advancedMode}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
