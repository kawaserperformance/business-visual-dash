
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building } from "lucide-react";
import { BasicInfo } from "@/types/business-info";

interface BusinessOverviewProps {
  basicInfo: BasicInfo;
}

export const BusinessOverview: React.FC<BusinessOverviewProps> = ({ basicInfo }) => {
  // تحسين التحقق من البيانات
  const hasBasicInfo = basicInfo && 
    (basicInfo.businessName || basicInfo.industry || basicInfo.description);
  
  console.log("Basic Info in Overview Component:", basicInfo); // إضافة للتشخيص
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Building className="ml-2 h-5 w-5" />
          نظرة عامة على النشاط التجاري
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!hasBasicInfo ? (
          <div className="text-center py-4 text-muted-foreground">
            لم يتم إدخال المعلومات الأساسية بعد. يرجى الانتقال إلى قسم "معلومات أساسية" لإضافة بيانات النشاط التجاري.
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-lg">{basicInfo.businessName || "غير محدد"}</h3>
                <p className="text-muted-foreground">{basicInfo.industry || "غير محدد"}</p>
                <p className="mt-2">{basicInfo.description || "لا يوجد وصف"}</p>
              </div>
              <div className="space-y-2">
                <p>
                  <span className="font-semibold">تاريخ التأسيس:</span> {basicInfo.foundedDate || "غير محدد"}
                </p>
                <p>
                  <span className="font-semibold">عدد الموظفين:</span> {basicInfo.employeesCount || 0}
                </p>
                <p>
                  <span className="font-semibold">الموقع:</span> {basicInfo.location || "غير محدد"}
                </p>
                <p>
                  <span className="font-semibold">الاتصال:</span> {basicInfo.contactInfo?.email || "لا يوجد"} 
                  {basicInfo.contactInfo?.phone ? ` | ${basicInfo.contactInfo.phone}` : ""}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
