
import React from "react";

interface BudgetMarketingBannerProps {
  // لا توجد خصائص مطلوبة حالياً
}

export const BudgetMarketingBanner: React.FC<BudgetMarketingBannerProps> = () => {
  return (
    <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-border/50">
      <div className="grid md:grid-cols-2 items-center">
        <div className="space-y-4 p-6">
          <h3 className="text-xl font-medium">خطة تسويقية ذكية لزيادة العائد على الاستثمار</h3>
          <p className="text-muted-foreground">
            وزع ميزانيتك بذكاء على المنصات الرقمية المختلفة واحصل على توصيات مخصصة
            لتحسين حملاتك وزيادة معدل التحويل في كل مرحلة من مراحل المسار التسويقي.
          </p>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center text-sm">
              <div className="h-4 w-4 ml-1 text-primary">✓</div>
              <span>توزيع ذكي للميزانية</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="h-4 w-4 ml-1 text-primary">✓</div>
              <span>استراتيجيات مخصصة</span>
            </div>
            <div className="flex items-center text-sm">
              <div className="h-4 w-4 ml-1 text-primary">✓</div>
              <span>تحليل الأداء</span>
            </div>
          </div>
        </div>
        <div className="p-6 hidden md:block">
          <img 
            src="/digital_marketing.jpg" 
            alt="التسويق الرقمي" 
            className="rounded-lg shadow-lg max-h-64 object-cover mx-auto"
          />
        </div>
      </div>
    </div>
  );
};
