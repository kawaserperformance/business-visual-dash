
import React, { useMemo, memo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Database, GitMerge, Link } from "lucide-react";
import { DataConnectionStatus } from "@/components/dashboard/DataConnectionStatus";
import { DataRelationshipViewWithContext } from "@/components/dashboard/DataRelationshipView";

const DataRelationships = memo(() => {
  // إنشاء محتوى مخطط بيانات المشروع باستخدام useMemo لتحسين الأداء
  const dataComponentsList = useMemo(() => {
    return [
      {
        id: 1,
        title: "المعلومات الأساسية",
        description: "بيانات المشروع الرئيسية، معلومات الاتصال، والمعلومات العامة"
      },
      {
        id: 2,
        title: "المنتجات والخدمات",
        description: "قائمة المنتجات، الأسعار، هوامش الربح، والتكاليف"
      },
      {
        id: 3,
        title: "بيانات السوق",
        description: "المنافسين، حجم السوق، والفرص التسويقية"
      },
      {
        id: 4,
        title: "التخطيط المالي",
        description: "تكاليف ثابتة، متغيرة، توقعات الإنتاج والعائدات"
      },
      {
        id: 5,
        title: "استراتيجية التسويق",
        description: "ميزانيات التسويق، قنوات التسويق والإعلان"
      }
    ];
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <GitMerge className="h-5 w-5" />
              علاقات البيانات
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-lg font-medium flex items-center">
                <Database className="mr-2 h-5 w-5" />
                فهم العلاقات بين بيانات المشروع
              </h3>
              <p className="text-muted-foreground mt-1">
                فهم العلاقات والتأثيرات بين المعلومات المختلفة في المشروع يساعدك على اتخاذ قرارات أفضل وفهم تأثير كل قسم على الأقسام الأخرى.
              </p>
            </div>
            
            <Separator />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-1 md:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center">
                      <Link className="mr-2 h-4 w-4" />
                      مكونات بيانات المشروع
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-4">
                    <ul className="space-y-2">
                      {dataComponentsList.map((item) => (
                        <li key={item.id} className="flex items-start">
                          <span className="bg-primary/10 text-primary rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium mr-2">{item.id}</span>
                          <div>
                            <p className="font-medium">{item.title}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                
                <div className="mt-6">
                  <DataRelationshipViewWithContext />
                </div>
              </div>
              
              <div className="col-span-1">
                <DataConnectionStatus />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

export default DataRelationships;
