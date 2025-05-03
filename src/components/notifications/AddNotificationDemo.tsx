
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useNotifications } from "@/contexts/NotificationContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { useForm } from "react-hook-form";

// مكون للعرض التجريبي لإضافة إشعارات جديدة
export const AddNotificationDemo: React.FC = () => {
  const { addNotification } = useNotifications();
  const [open, setOpen] = useState(false);
  
  const form = useForm({
    defaultValues: {
      title: "",
      message: "",
      type: "info" as "info" | "success" | "warning" | "error"
    }
  });

  const onSubmit = (data: { title: string; message: string; type: "info" | "success" | "warning" | "error" }) => {
    addNotification({
      title: data.title,
      message: data.message,
      type: data.type
    });
    
    form.reset();
    setOpen(false);
  };

  // إضافة أمثلة سريعة للإشعارات
  const addQuickNotification = (type: "info" | "success" | "warning" | "error") => {
    const titles = {
      info: "معلومات جديدة",
      success: "تم بنجاح",
      warning: "تنبيه هام",
      error: "حدث خطأ"
    };
    
    const messages = {
      info: "هناك معلومات جديدة متاحة في لوحة التحكم.",
      success: "تم حفظ التغييرات بنجاح.",
      warning: "يرجى مراجعة البيانات قبل المتابعة.",
      error: "تعذر إكمال العملية بسبب خطأ في النظام."
    };
    
    addNotification({
      title: titles[type],
      message: messages[type],
      type
    });
  };

  return (
    <div className="flex flex-col space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => addQuickNotification("info")}>
          إشعار معلومات
        </Button>
        <Button variant="outline" onClick={() => addQuickNotification("success")}>
          إشعار نجاح
        </Button>
        <Button variant="outline" onClick={() => addQuickNotification("warning")}>
          إشعار تحذير
        </Button>
        <Button variant="outline" onClick={() => addQuickNotification("error")}>
          إشعار خطأ
        </Button>
      </div>
      
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button>إضافة إشعار مخصص</Button>
        </DialogTrigger>
        <DialogContent dir="rtl">
          <DialogHeader>
            <DialogTitle>إضافة إشعار جديد</DialogTitle>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>العنوان</FormLabel>
                    <FormControl>
                      <Input placeholder="عنوان الإشعار" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الرسالة</FormLabel>
                    <FormControl>
                      <Textarea placeholder="نص الإشعار" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نوع الإشعار</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر نوع الإشعار" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="info">معلومات</SelectItem>
                        <SelectItem value="success">نجاح</SelectItem>
                        <SelectItem value="warning">تحذير</SelectItem>
                        <SelectItem value="error">خطأ</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              
              <div className="flex justify-end">
                <Button type="submit">إضافة</Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
