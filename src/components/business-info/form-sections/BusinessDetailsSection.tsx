
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="businessName">اسم النشاط التجاري</Label>
          <Input
            id="businessName"
            name="businessName"
            value={data.businessName}
            onChange={onChange}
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
            onChange={onChange}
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
          onChange={onChange}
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
            onChange={onChange}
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
            onChange={(e) => onNumberChange('employeesCount', Number(e.target.value))}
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
            onChange={onChange}
            placeholder="المدينة، البلد"
            className="focus:border-primary"
          />
        </div>
      </div>
    </>
  );
};
