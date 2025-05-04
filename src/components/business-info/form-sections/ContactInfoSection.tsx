
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface ContactInfoSectionProps {
  data: BasicInfo;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const ContactInfoSection = ({ data, onChange }: ContactInfoSectionProps) => {
  return (
    <>
      <h3 className="heading-tertiary mb-3">معلومات الاتصال</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="contactInfo.email">البريد الإلكتروني</Label>
          <Input
            id="contactInfo.email"
            name="contactInfo.email"
            type="email"
            value={data.contactInfo.email}
            onChange={onChange}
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
            onChange={onChange}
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
            onChange={onChange}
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
            onChange={onChange}
            placeholder="العنوان التفصيلي"
            className="focus:border-primary"
          />
        </div>
      </div>
    </>
  );
};
