
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const businessRuleSchema = z.object({
  title: z.string().min(3, { message: "العنوان يجب أن يكون 3 أحرف على الأقل" }),
  description: z.string().min(10, { message: "الوصف يجب أن يكون 10 أحرف على الأقل" }),
  category: z.string().min(1, { message: "يرجى اختيار فئة" }),
  priority: z.enum(["high", "medium", "low"]),
  status: z.enum(["active", "inactive", "draft"]),
  affects: z.array(z.string()).min(1, { message: "يرجى تحديد قسم واحد على الأقل" }),
});

type BusinessRuleValues = z.infer<typeof businessRuleSchema>;

interface BusinessRulesFormProps {
  onSuccess?: () => void;
}

export function BusinessRulesForm({ onSuccess }: BusinessRulesFormProps) {
  const { businessInfo, updateBusinessInfo } = useBusinessContext();
  
  const form = useForm<BusinessRuleValues>({
    resolver: zodResolver(businessRuleSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      priority: "medium",
      status: "active",
      affects: [],
    },
  });
  
  const onSubmit = (data: BusinessRuleValues) => {
    const newRule = {
      id: Date.now().toString(),
      ...data,
    };
    
    // Get existing rules or initialize empty array
    // Fix: Handle businessRules as an array directly
    const existingRules = Array.isArray(businessInfo?.businessRules) 
      ? businessInfo.businessRules 
      : [];
    
    // Update business info with new rule
    updateBusinessInfo("businessRules", [
      ...existingRules,
      newRule
    ]);
    
    toast.success("تم إضافة قاعدة العمل بنجاح");
    form.reset();
    
    if (onSuccess) {
      onSuccess();
    }
  };
  
  // Business sections that can be affected by rules
  const businessSections = [
    { id: "basicInfo", label: "المعلومات الأساسية" },
    { id: "productsServices", label: "المنتجات والخدمات" },
    { id: "marketInfo", label: "معلومات السوق" },
    { id: "financialPlan", label: "الخطة المالية" },
    { id: "marketingStrategy", label: "استراتيجية التسويق" },
    { id: "inventory", label: "المخزون" },
    { id: "sales", label: "المبيعات" },
    { id: "operations", label: "العمليات" },
  ];
  
  // Business rule categories
  const categories = [
    { id: "operational", label: "تشغيلية" },
    { id: "financial", label: "مالية" },
    { id: "marketing", label: "تسويقية" },
    { id: "human_resources", label: "موارد بشرية" },
    { id: "legal", label: "قانونية" },
    { id: "quality", label: "جودة" },
    { id: "customer_service", label: "خدمة عملاء" },
    { id: "other", label: "أخرى" },
  ];
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>عنوان القاعدة</FormLabel>
                <FormControl>
                  <Input placeholder="أدخل عنوان قاعدة العمل" {...field} />
                </FormControl>
                <FormDescription>
                  عنوان مختصر ومعبر عن قاعدة العمل
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الفئة</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر فئة القاعدة" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  فئة القاعدة تساعد في تنظيم وترتيب القواعد
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>الوصف</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="اكتب تفاصيل ووصف قاعدة العمل"
                  className="min-h-[120px]"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                وصف تفصيلي للقاعدة والغرض منها وكيفية تطبيقها
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="priority"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الأولوية</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="حدد أولوية القاعدة" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="high">عالية</SelectItem>
                    <SelectItem value="medium">متوسطة</SelectItem>
                    <SelectItem value="low">منخفضة</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>
                  أولوية القاعدة تحدد أهميتها ومدى الالتزام بها
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الحالة</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="حدد حالة القاعدة" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="active">نشطة</SelectItem>
                    <SelectItem value="inactive">غير نشطة</SelectItem>
                    <SelectItem value="draft">مسودة</SelectItem>
                  </SelectContent>
                </Select>
                <FormDescription>
                  حالة القاعدة تحدد ما إذا كانت مفعلة وقابلة للتطبيق
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="affects"
          render={() => (
            <FormItem>
              <div className="mb-2">
                <FormLabel>تؤثر على</FormLabel>
                <FormDescription>
                  حدد الأقسام التي تتأثر بهذه القاعدة
                </FormDescription>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {businessSections.map((section) => (
                  <FormField
                    key={section.id}
                    control={form.control}
                    name="affects"
                    render={({ field }) => {
                      return (
                        <FormItem
                          key={section.id}
                          className="flex flex-row items-start space-x-3 space-y-0"
                        >
                          <FormControl>
                            <Checkbox
                              checked={field.value?.includes(section.id)}
                              onCheckedChange={(checked) => {
                                return checked
                                  ? field.onChange([...field.value, section.id])
                                  : field.onChange(
                                      field.value?.filter(
                                        (value) => value !== section.id
                                      )
                                    );
                              }}
                            />
                          </FormControl>
                          <FormLabel className="font-normal">
                            {section.label}
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full md:w-auto">
          إضافة قاعدة
        </Button>
      </form>
    </Form>
  );
}
