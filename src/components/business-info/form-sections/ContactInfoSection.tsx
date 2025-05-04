
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Mail, Phone, Globe, MapPin } from "lucide-react";

interface ContactInfoSectionProps {
  data: BasicInfo;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const ContactInfoSection = ({ data, onChange }: ContactInfoSectionProps) => {
  return (
    <>
      <h3 className="text-lg font-semibold mb-4 text-custom-navy">معلومات الاتصال</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="contactInfo.email" className="text-sm font-medium flex items-center gap-1.5">
            <Mail className="h-4 w-4 text-primary" />
            البريد الإلكتروني
          </Label>
          <Input
            id="contactInfo.email"
            name="contactInfo.email"
            type="email"
            value={data.contactInfo.email}
            onChange={onChange}
            placeholder="example@domain.com"
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
            dir="ltr"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactInfo.phone" className="text-sm font-medium flex items-center gap-1.5">
            <Phone className="h-4 w-4 text-primary" />
            رقم الهاتف
          </Label>
          <Input
            id="contactInfo.phone"
            name="contactInfo.phone"
            value={data.contactInfo.phone}
            onChange={onChange}
            placeholder="+966 5xxxxxxxx"
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
            dir="ltr"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        <div className="space-y-2">
          <Label htmlFor="contactInfo.website" className="text-sm font-medium flex items-center gap-1.5">
            <Globe className="h-4 w-4 text-primary" />
            الموقع الإلكتروني
          </Label>
          <Input
            id="contactInfo.website"
            name="contactInfo.website"
            value={data.contactInfo.website}
            onChange={onChange}
            placeholder="https://www.example.com"
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
            dir="ltr"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactInfo.address" className="text-sm font-medium flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-primary" />
            العنوان
          </Label>
          <Input
            id="contactInfo.address"
            name="contactInfo.address"
            value={data.contactInfo.address}
            onChange={onChange}
            placeholder="العنوان التفصيلي"
            className="focus:border-primary focus:ring-primary/30 hover:border-primary/50 transition-all"
          />
        </div>
      </div>
    </>
  );
};
