
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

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

  return (
    <Card>
      <CardHeader>
        <CardTitle>المعلومات الأساسية للنشاط التجاري</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="businessName">اسم النشاط التجاري</Label>
            <Input
              id="businessName"
              name="businessName"
              value={data.businessName}
              onChange={handleChange}
              placeholder="أدخل اسم النشاط التجاري"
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
            />
          </div>
        </div>

        <Separator className="my-4" />
        
        <h3 className="text-lg font-medium">معلومات الاتصال</h3>
        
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
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
