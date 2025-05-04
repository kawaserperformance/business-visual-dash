
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

// نموذج التحقق من صحة البيانات
const financialFormSchema = z.object({
  monthlyFixedCost: z.number().min(0, "يجب أن تكون التكلفة الثابتة صفر أو أكثر"),
  monthlyVariableCost: z.number().min(0, "يجب أن تكون التكلفة المتغيرة صفر أو أكثر"),
  monthlyVolume: z.number().min(0, "يجب أن يكون حجم المبيعات صفر أو أكثر"),
  unitPrice: z.number().min(0, "يجب أن يكون سعر الوحدة صفر أو أكثر"),
  initialInvestment: z.number().min(0, "يجب أن يكون الاستثمار المبدئي صفر أو أكثر"),
  marketingBudget: z.number().min(0, "يجب أن تكون ميزانية التسويق صفر أو أكثر")
});

type FinancialFormValues = z.infer<typeof financialFormSchema>;

// البيانات الافتراضية
const defaultValues: Partial<FinancialFormValues> = {
  monthlyFixedCost: 5000,
  monthlyVariableCost: 20,
  monthlyVolume: 500,
  unitPrice: 50,
  initialInvestment: 50000,
  marketingBudget: 2000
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
      onSubmit(data);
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

  // تحويل القيمة إلى رقم
  const toNumber = (value: string): number => {
    const parsedValue = parseFloat(value);
    return isNaN(parsedValue) ? 0 : parsedValue;
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="grid gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="grid gap-4">
              {/* التكلفة الثابتة الشهرية */}
              <div className="grid gap-2">
                <Label htmlFor="monthlyFixedCost">
                  التكلفة الثابتة الشهرية (ريال)
                </Label>
                <Input
                  id="monthlyFixedCost"
                  type="number"
                  step="100"
                  min="0"
                  placeholder="أدخل التكلفة الثابتة الشهرية"
                  {...register("monthlyFixedCost", {
                    setValueAs: toNumber,
                  })}
                />
                {errors.monthlyFixedCost && (
                  <p className="text-sm text-red-500">{errors.monthlyFixedCost.message}</p>
                )}
              </div>

              {/* تكلفة الوحدة المتغيرة */}
              <div className="grid gap-2">
                <Label htmlFor="monthlyVariableCost">
                  تكلفة الوحدة المتغيرة (ريال)
                </Label>
                <Input
                  id="monthlyVariableCost"
                  type="number"
                  step="1"
                  min="0"
                  placeholder="أدخل تكلفة الوحدة المتغيرة"
                  {...register("monthlyVariableCost", {
                    setValueAs: toNumber,
                  })}
                />
                {errors.monthlyVariableCost && (
                  <p className="text-sm text-red-500">{errors.monthlyVariableCost.message}</p>
                )}
              </div>

              {/* حجم المبيعات الشهرية */}
              <div className="grid gap-2">
                <Label htmlFor="monthlyVolume">
                  حجم المبيعات الشهرية (وحدة)
                </Label>
                <Input
                  id="monthlyVolume"
                  type="number"
                  step="10"
                  min="0"
                  placeholder="أدخل حجم المبيعات الشهرية"
                  {...register("monthlyVolume", {
                    setValueAs: toNumber,
                  })}
                />
                {errors.monthlyVolume && (
                  <p className="text-sm text-red-500">{errors.monthlyVolume.message}</p>
                )}
              </div>

              {/* سعر الوحدة */}
              <div className="grid gap-2">
                <Label htmlFor="unitPrice">
                  سعر الوحدة (ريال)
                </Label>
                <Input
                  id="unitPrice"
                  type="number"
                  step="1"
                  min="0"
                  placeholder="أدخل سعر الوحدة"
                  {...register("unitPrice", {
                    setValueAs: toNumber,
                  })}
                />
                {errors.unitPrice && (
                  <p className="text-sm text-red-500">{errors.unitPrice.message}</p>
                )}
              </div>

              {/* حقول متقدمة */}
              {advancedMode && (
                <>
                  {/* الاستثمار المبدئي */}
                  <div className="grid gap-2">
                    <Label htmlFor="initialInvestment">
                      الاستثمار المبدئي (ريال)
                    </Label>
                    <Input
                      id="initialInvestment"
                      type="number"
                      step="1000"
                      min="0"
                      placeholder="أدخل الاستثمار المبدئي"
                      {...register("initialInvestment", {
                        setValueAs: toNumber,
                      })}
                    />
                    {errors.initialInvestment && (
                      <p className="text-sm text-red-500">{errors.initialInvestment.message}</p>
                    )}
                  </div>

                  {/* ميزانية التسويق */}
                  <div className="grid gap-2">
                    <Label htmlFor="marketingBudget">
                      ميزانية التسويق الشهرية (ريال)
                    </Label>
                    <Input
                      id="marketingBudget"
                      type="number"
                      step="100"
                      min="0"
                      placeholder="أدخل ميزانية التسويق"
                      {...register("marketingBudget", {
                        setValueAs: toNumber,
                      })}
                    />
                    {errors.marketingBudget && (
                      <p className="text-sm text-red-500">{errors.marketingBudget.message}</p>
                    )}
                  </div>
                </>
              )}

              {/* زر تبديل الوضع المتقدم */}
              <Button
                type="button"
                variant="outline"
                onClick={() => setAdvancedMode(!advancedMode)}
              >
                {advancedMode ? "إخفاء الخيارات المتقدمة" : "إظهار الخيارات المتقدمة"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* أزرار الإجراءات */}
        <div className="flex justify-end gap-4">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "جاري الحفظ..." : "حفظ البيانات"}
          </Button>
        </div>
      </div>
    </form>
  );
}

