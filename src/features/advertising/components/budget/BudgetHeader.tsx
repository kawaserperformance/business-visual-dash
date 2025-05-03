
import React from "react";
import { InfoTooltip } from "@/components/ui/info-tooltip";

interface BudgetHeaderProps {
  // لا توجد خصائص مطلوبة حالياً
}

export const BudgetHeader: React.FC<BudgetHeaderProps> = () => {
  return (
    <div className="space-y-2">
      <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">أداة توزيع ميزانية الإعلانات واستراتيجية التسويق</h2>
      <div className="flex items-baseline gap-2">
        <p className="text-muted-foreground">قم بتوزيع ميزانيتك الإعلانية على مختلف المنصات وتحليل التأثير المتوقع في كل مرحلة من مراحل المسار التسويقي</p>
        <InfoTooltip content={
          <div className="space-y-2">
            <p>هذه الأداة تساعدك على:</p>
            <ul className="list-disc list-inside">
              <li>توزيع الميزانية الإعلانية بين المنصات المختلفة</li>
              <li>تخصيص ميزانية لكل مرحلة من مراحل المسار التسويقي</li>
              <li>تقدير النتائج المتوقعة من الإنفاق الإعلاني</li>
              <li>الحصول على توصيات لتحسين أداء حملاتك الإعلانية</li>
            </ul>
            <p className="mt-2 font-medium">لمعرفة كيفية استخدام الأداة، يمكنك زيارة <a href="/how-to-use" className="text-primary underline">دليل الاستخدام</a></p>
          </div>
        } />
      </div>
    </div>
  );
};
