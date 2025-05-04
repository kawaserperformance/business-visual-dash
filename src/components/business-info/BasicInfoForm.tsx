
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";

interface BasicInfoFormProps {
  data: BasicInfo;
  onUpdate: (data: Partial<BasicInfo>) => void;
  onFieldChange?: () => void;
}

export const BasicInfoForm: React.FC<BasicInfoFormProps> = ({ data, onUpdate, onFieldChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    if (name.startsWith("contactInfo.")) {
      const field = name.split(".")[1];
      onUpdate({
        contactInfo: {
          ...data.contactInfo,
          [field]: value
        }
      });
    } else {
      onUpdate({ [name]: value });
    }
    
    if (onFieldChange) {
      onFieldChange();
    }
  };

  // حساب نسبة إكمال النموذج
  const calculateCompletionPercentage = () => {
    let completedFields = 0;
    let totalFields = 0;
    
    // التحقق من الحقول الرئيسية
    const mainFields = ['businessName', 'industry', 'description', 'foundedDate', 'employeesCount', 'location'];
    
    for (const field of mainFields) {
      totalFields++;
      if (data[field as keyof typeof data] && String(data[field as keyof typeof data]).trim() !== '') {
        completedFields++;
      }
    }
    
    // التحقق من حقول معلومات الاتصال
    const contactFields = ['email', 'phone', 'website', 'address'];
    
    for (const field of contactFields) {
      totalFields++;
      if (data.contactInfo[field as keyof typeof data.contactInfo] && 
          String(data.contactInfo[field as keyof typeof data.contactInfo]).trim() !== '') {
        completedFields++;
      }
    }
    
    return Math.round((completedFields / totalFields) * 100);
  };
  
  const completionPercentage = calculateCompletionPercentage();

  return (
    <Card className="animate-fade-in">
      <CardHeader className="pb-3 border-b">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold">المعلومات الأساسية للنشاط التجاري</CardTitle>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-1 text-sm text-muted-foreground cursor-help bg-muted/30 px-2 py-1 rounded-full">
                  <Info className="h-4 w-4" />
                  <span>اكتمال البيانات: {completionPercentage}%</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>نسبة اكتمال المعلومات الأساسية</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Progress className="mt-2 progress-enhanced" value={completionPercentage} />
      </CardHeader>
      <CardContent className="space-y-6 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="businessName">اسم النشاط التجاري</Label>
            <Input
              id="businessName"
              name="businessName"
              value={data.businessName}
              onChange={handleChange}
              placeholder="أدخل اسم النشاط التجاري"
              className="focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">المجال / القطاع</Label>
            <Input
              id="industry"
              name="industry"
              value={data.industry}
              onChange={handleChange}
              placeholder="مثال: تقنية، تجارة إلكترونية، خدمات..."
              className="focus:border-primary"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">وصف النشاط التجاري</Label>
          <Textarea
            id="description"
            name="description"
            value={data.description}
            onChange={handleChange}
            placeholder="اكتب وصفاً مختصراً عن النشاط التجاري ومنتجاته/خدماته"
            rows={4}
            className="form-input resize-none focus:border-primary"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label htmlFor="foundedDate">تاريخ التأسيس</Label>
            <Input
              id="foundedDate"
              name="foundedDate"
              type="date"
              value={data.foundedDate}
              onChange={handleChange}
              className="focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="employeesCount">عدد الموظفين</Label>
            <Input
              id="employeesCount"
              name="employeesCount"
              type="number"
              value={data.employeesCount}
              onChange={(e) => onUpdate({ employeesCount: Number(e.target.value) })}
              min={0}
              className="focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">الموقع</Label>
            <Input
              id="location"
              name="location"
              value={data.location}
              onChange={handleChange}
              placeholder="المدينة، البلد"
              className="focus:border-primary"
            />
          </div>
        </div>

        <Separator className="my-4" />
        
        <h3 className="heading-tertiary mb-3">معلومات الاتصال</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="contactInfo.email">البريد الإلكتروني</Label>
            <Input
              id="contactInfo.email"
              name="contactInfo.email"
              type="email"
              value={data.contactInfo.email}
              onChange={handleChange}
              placeholder="example@domain.com"
              className="focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactInfo.phone">رقم الهاتف</Label>
            <Input
              id="contactInfo.phone"
              name="contactInfo.phone"
              value={data.contactInfo.phone}
              onChange={handleChange}
              placeholder="+966 5xxxxxxxx"
              className="focus:border-primary"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="contactInfo.website">الموقع الإلكتروني</Label>
            <Input
              id="contactInfo.website"
              name="contactInfo.website"
              value={data.contactInfo.website}
              onChange={handleChange}
              placeholder="https://www.example.com"
              className="focus:border-primary"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contactInfo.address">العنوان</Label>
            <Input
              id="contactInfo.address"
              name="contactInfo.address"
              value={data.contactInfo.address}
              onChange={handleChange}
              placeholder="العنوان التفصيلي"
              className="focus:border-primary"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
