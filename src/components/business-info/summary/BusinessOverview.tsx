
import React from "react";
import { BasicInfo } from "@/types/business-info";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar, Users, MapPin, Mail, Phone, Globe } from "lucide-react";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { LinkPreview } from "@/components/ui/link-preview";
import { motion } from "framer-motion";

interface BusinessOverviewProps {
  basicInfo: BasicInfo;
}

export const BusinessOverview: React.FC<BusinessOverviewProps> = ({ basicInfo }) => {
  const formattedDate = basicInfo.foundedDate ? format(new Date(basicInfo.foundedDate), 'PPP', { locale: ar }) : 'غير محدد';
  
  return (
    <Card className="overflow-hidden border border-border/50 bg-white dark:bg-card">
      <CardHeader className="bg-gradient-to-r from-custom-navy/95 to-custom-navy/80 text-white p-6">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Briefcase className="h-6 w-6 text-primary" />
            <span className="text-xl">{basicInfo.businessName || 'اسم النشاط التجاري'}</span>
          </div>
          <span className="text-sm bg-primary/20 px-3 py-1 rounded-full">{basicInfo.industry || 'القطاع'}</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6">
        <motion.div 
          className="mb-4 text-muted-foreground"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {basicInfo.description || 'لا يوجد وصف للنشاط التجاري'}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-custom-navy mb-3 border-b pb-1">معلومات النشاط</h4>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">تاريخ التأسيس:</span>
                <span className="font-medium">{formattedDate}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Users className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">عدد الموظفين:</span>
                <span className="font-medium">{basicInfo.employeesCount || '0'}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">الموقع:</span>
                <span className="font-medium">{basicInfo.location || 'غير محدد'}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-medium text-custom-navy mb-3 border-b pb-1">معلومات الاتصال</h4>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">البريد الإلكتروني:</span>
                <span className="font-medium">{basicInfo.contactInfo.email || 'غير محدد'}</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">رقم الهاتف:</span>
                <span className="font-medium">{basicInfo.contactInfo.phone || 'غير محدد'}</span>
              </div>
              
              {basicInfo.contactInfo.website && (
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">الموقع الإلكتروني:</span>
                  <LinkPreview url={basicInfo.contactInfo.website}>
                    <span className="font-medium text-primary hover:underline cursor-pointer">
                      {basicInfo.contactInfo.website}
                    </span>
                  </LinkPreview>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
