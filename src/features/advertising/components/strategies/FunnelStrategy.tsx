
import React from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/utils/calculationUtils";

interface FunnelStrategyProps {
  funnelDistribution: {
    tofu: number;
    mofu: number;
    bofu: number;
  };
  totalBudget: number;
}

export const FunnelStrategy: React.FC<FunnelStrategyProps> = ({ 
  funnelDistribution,
  totalBudget
}) => {
  const tofuBudget = (funnelDistribution.tofu / 100) * totalBudget;
  const mofuBudget = (funnelDistribution.mofu / 100) * totalBudget;
  const bofuBudget = (funnelDistribution.bofu / 100) * totalBudget;

  const funnelStrategies = {
    tofu: [
      "استخدام إعلانات الوعي بالعلامة التجارية على منصات مثل فيسبوك وانستغرام",
      "إنشاء محتوى فيديو جذاب للوصول إلى جمهور جديد",
      "الاستثمار في إعلانات البحث العامة للعبارات ذات الصلة",
      "توظيف مؤثرين للترويج للعلامة التجارية",
      "تنظيم فعاليات افتراضية تعليمية لزيادة الوعي"
    ],
    mofu: [
      "تطوير محتوى مدونة قيم ومقالات متخصصة",
      "إنشاء كتب إلكترونية ودليل لتقديم قيمة للجمهور المهتم",
      "تقديم العروض التوضيحية والندوات عبر الإنترنت",
      "استخدام الرسائل الإخبارية لتعميق العلاقة مع الجمهور",
      "إعلانات إعادة الاستهداف للزوار السابقين للموقع"
    ],
    bofu: [
      "تقديم عروض خاصة وتخفيضات للعملاء المحتملين",
      "استخدام شهادات العملاء وقصص النجاح",
      "إنشاء صفحات هبوط مخصصة للتحويل",
      "استخدام الدردشة المباشرة للرد على استفسارات العملاء",
      "تطوير برنامج للإحالات لتشجيع التسويق الشفهي"
    ]
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="py-3">
            <CardTitle className="text-md flex items-center">
              <span className="inline-block w-3 h-3 rounded-full bg-purple-500 mr-2"></span> 
              مرحلة الوعي (TOFU)
            </CardTitle>
          </CardHeader>
          <CardContent className="py-2">
            <p className="text-sm text-muted-foreground mb-2">
              استراتيجيات لزيادة الوعي بالعلامة التجارية وجذب جمهور جديد
            </p>
            <div className="flex justify-between text-sm">
              <span>الميزانية:</span>
              <span className="font-medium">
                {formatCurrency(tofuBudget)} ({funnelDistribution.tofu}%)
              </span>
            </div>
            
            <div className="mt-4">
              <h4 className="font-medium mb-2 text-sm">الاستراتيجيات المقترحة:</h4>
              <ul className="space-y-1 list-disc list-inside text-xs">
                {funnelStrategies.tofu.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="py-3">
            <CardTitle className="text-md flex items-center">
              <span className="inline-block w-3 h-3 rounded-full bg-green-500 mr-2"></span> 
              مرحلة الاهتمام (MOFU)
            </CardTitle>
          </CardHeader>
          <CardContent className="py-2">
            <p className="text-sm text-muted-foreground mb-2">
              استراتيجيات لبناء العلاقة مع الجمهور وتثقيفه
            </p>
            <div className="flex justify-between text-sm">
              <span>الميزانية:</span>
              <span className="font-medium">
                {formatCurrency(mofuBudget)} ({funnelDistribution.mofu}%)
              </span>
            </div>
            
            <div className="mt-4">
              <h4 className="font-medium mb-2 text-sm">الاستراتيجيات المقترحة:</h4>
              <ul className="space-y-1 list-disc list-inside text-xs">
                {funnelStrategies.mofu.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="py-3">
            <CardTitle className="text-md flex items-center">
              <span className="inline-block w-3 h-3 rounded-full bg-amber-500 mr-2"></span> 
              مرحلة التحويل (BOFU)
            </CardTitle>
          </CardHeader>
          <CardContent className="py-2">
            <p className="text-sm text-muted-foreground mb-2">
              استراتيجيات لتحويل الجمهور المهتم إلى عملاء
            </p>
            <div className="flex justify-between text-sm">
              <span>الميزانية:</span>
              <span className="font-medium">
                {formatCurrency(bofuBudget)} ({funnelDistribution.bofu}%)
              </span>
            </div>
            
            <div className="mt-4">
              <h4 className="font-medium mb-2 text-sm">الاستراتيجيات المقترحة:</h4>
              <ul className="space-y-1 list-disc list-inside text-xs">
                {funnelStrategies.bofu.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-4 text-sm text-muted-foreground">
        <h3 className="font-medium text-base mb-2">ملاحظات تنفيذية:</h3>
        <ul className="space-y-1 list-disc list-inside">
          <li>لتحقيق أفضل النتائج، يجب تنسيق استراتيجيات كل مرحلة من مراحل القمع التسويقي بشكل متكامل</li>
          <li>قم بقياس النتائج بشكل مستمر وتعديل توزيع الميزانية بناءً على الأداء</li>
          <li>تأكد من استهداف كل مرحلة بمحتوى وعروض مناسبة لمستوى اهتمام الجمهور</li>
        </ul>
      </div>
    </div>
  );
};
