
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { toast } from "sonner";
import { v4 as uuidv4 } from "uuid";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "يجب أن يحتوي اسم العنصر على حرفين على الأقل",
  }),
  sku: z.string().min(3, {
    message: "يجب أن يحتوي رمز المنتج على 3 أحرف على الأقل",
  }),
  category: z.string().min(2, {
    message: "يرجى تحديد فئة للعنصر",
  }),
  currentQuantity: z.coerce.number().min(0, {
    message: "يجب أن تكون الكمية الحالية صفر أو أكثر",
  }),
  minQuantity: z.coerce.number().min(0, {
    message: "يجب أن يكون الحد الأدنى للكمية صفر أو أكثر",
  }),
  optimalQuantity: z.coerce.number().min(0, {
    message: "يجب أن تكون الكمية المثالية صفر أو أكثر",
  }),
  unitCost: z.coerce.number().min(0, {
    message: "يجب أن تكون تكلفة الوحدة أكبر من صفر",
  }),
  supplier: z.string().min(2, {
    message: "يرجى تحديد اسم المورد",
  }),
  lastRestockDate: z.string().min(1, {
    message: "يرجى تحديد تاريخ آخر إعادة تخزين",
  }),
  location: z.string().min(1, {
    message: "يرجى تحديد موقع التخزين",
  }),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface InventoryFormProps {
  onSuccess: () => void;
}

export function InventoryForm({ onSuccess }: InventoryFormProps) {
  const { businessInfo, updateBusinessInfo } = useBusinessContext();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      sku: "",
      category: "",
      currentQuantity: 0,
      minQuantity: 0,
      optimalQuantity: 0,
      unitCost: 0,
      supplier: "",
      lastRestockDate: new Date().toISOString().split('T')[0],
      location: "",
      notes: "",
    },
  });

  function onSubmit(data: FormValues) {
    // Create new inventory item
    const newItem = {
      id: uuidv4(),
      ...data
    };
    
    // Get current inventory items or initialize empty array
    const currentItems = businessInfo?.inventory?.items || [];
    
    // Update business info with the new item
    updateBusinessInfo("inventory", {
      items: [...currentItems, newItem]
    });
    
    toast.success("تم إضافة العنصر إلى المخزون بنجاح");
    
    // Reset form
    form.reset();
    
    // Call success callback
    onSuccess();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>اسم العنصر</FormLabel>
                <FormControl>
                  <Input placeholder="أدخل اسم العنصر" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="sku"
            render={({ field }) => (
              <FormItem>
                <FormLabel>رمز المنتج (SKU)</FormLabel>
                <FormControl>
                  <Input placeholder="مثال: PRD-001" {...field} />
                </FormControl>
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
                <FormControl>
                  <Input placeholder="مثال: مواد خام، منتجات نهائية" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="supplier"
            render={({ field }) => (
              <FormItem>
                <FormLabel>المورد</FormLabel>
                <FormControl>
                  <Input placeholder="اسم المورد" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="currentQuantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الكمية الحالية</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="minQuantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الحد الأدنى للكمية</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormDescription>
                  سيتم تنبيهك عندما تصل الكمية لهذا الحد
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="optimalQuantity"
            render={({ field }) => (
              <FormItem>
                <FormLabel>الكمية المثالية</FormLabel>
                <FormControl>
                  <Input type="number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="unitCost"
            render={({ field }) => (
              <FormItem>
                <FormLabel>تكلفة الوحدة (ريال)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.01" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="lastRestockDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>تاريخ آخر إعادة تخزين</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>موقع التخزين</FormLabel>
                <FormControl>
                  <Input placeholder="مثال: المستودع الرئيسي، الرف A3" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>ملاحظات</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="أي ملاحظات إضافية عن هذا العنصر"
                  className="min-h-[80px]" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" className="w-full md:w-auto">إضافة للمخزون</Button>
      </form>
    </Form>
  );
}
