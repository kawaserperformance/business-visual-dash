
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface BusinessDetailsSectionProps {
  data: BasicInfo;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onNumberChange: (field: string, value: number) => void;
}

export const BusinessDetailsSection = ({ 
  data, 
  onChange, 
  onNumberChange 
}: BusinessDetailsSectionProps) => {
  return (
    <>
      <h3 className="text-lg font-semibold mb-4 text-custom-navy">معلومات النشاط الأساسية</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="businessName" className="text-sm font-medium">اسم النشاط التجاري</Label>
          <Input
            id="businessName"
            name="businessName"
            value={data.businessName}
            onChange={onChange}
            placeholder="أدخل اسم النشاط التجاري"
            className={cn(
              "focus:border-primary focus:ring-primary/30 transition-all", 
              "hover:border-primary/50"
            )}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry" className="text-sm font-medium">المجال / القطاع</Label>
          <Input
            id="industry"
            name="industry"
            value={data.industry}
            onChange={onChange}
            placeholder="مثال: تقنية، تجارة إلكترونية، خدمات..."
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="space-y-2 my-4">
        <Label htmlFor="description" className="text-sm font-medium">وصف النشاط التجاري</Label>
        <Textarea
          id="description"
          name="description"
          value={data.description}
          onChange={onChange}
          placeholder="اكتب وصفاً مختصراً عن النشاط التجاري ومنتجاته/خدماته"
          rows={4}
          className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        <div className="space-y-2">
          <Label htmlFor="foundedDate" className="text-sm font-medium">تاريخ التأسيس</Label>
          <Input
            id="foundedDate"
            name="foundedDate"
            type="date"
            value={data.foundedDate}
            onChange={onChange}
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="employeesCount" className="text-sm font-medium">عدد الموظفين</Label>
          <Input
            id="employeesCount"
            name="employeesCount"
            type="number"
            value={data.employeesCount}
            onChange={(e) => onNumberChange('employeesCount', Number(e.target.value))}
            min={0}
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-sm font-medium">الموقع</Label>
          <Input
            id="location"
            name="location"
            value={data.location}
            onChange={onChange}
            placeholder="المدينة، البلد"
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
          />
        </div>
      </div>
    </>
  );
};
