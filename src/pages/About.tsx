
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div dir="rtl" className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">حول الأداة</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>الشركة المطوّرة</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center mb-6">
                <img 
                  src="/lovable-uploads/kawaser-logo.jpg" 
                  alt="شعار شركة كواسر" 
                  className="h-24 object-contain"
                />
              </div>
              
              <p className="text-lg">
                تم تطوير هذه الأداة بواسطة شركة كواسر، وهي شركة متخصصة في التسويق الرقمي وتحسين الأداء الإعلاني، تقدم خدماتها باحترافية عالية لتعزيز نمو الأعمال وزيادة المبيعات.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">خدمات شركة كواسر:</h3>
              <ul className="space-y-3 list-disc list-inside">
                <li>
                  <strong>إعداد وتنفيذ الحملات الإعلانية المدفوعة (Performance Marketing):</strong>
                  <p className="mr-6 mt-1">
                    تنفيذ حملات فعالة على منصات مثل Google Ads وMeta (Facebook/Instagram) مع استهداف دقيق وتحقيق أفضل عائد على الاستثمار (ROI).
                  </p>
                </li>
                <li>
                  <strong>تحليل الأداء وتحسين النتائج (Optimization):</strong>
                  <p className="mr-6 mt-1">
                    استخدام أدوات تحليل متقدمة لقياس الأداء، إجراء اختبارات A/B، وتعديل الاستراتيجيات لتحقيق أفضل النتائج بأقل تكلفة ممكنة.
                  </p>
                </li>
                <li>
                  <strong>تصميم وإدارة المحتوى التسويقي:</strong>
                  <p className="mr-6 mt-1">
                    إنشاء حملات تعتمد على محتوى بصري وكتابي جذّاب، يلائم الجمهور المستهدف، ويعزز التفاعل والمبيعات.
                  </p>
                </li>
                <li>
                  <strong>أتمتة التسويق وربط الأنظمة (Marketing Automation):</strong>
                  <p className="mr-6 mt-1">
                    استخدام أدوات مثل HubSpot وغيرها لربط حملات الإعلانات بالتسويق عبر البريد الإلكتروني وإدارة العلاقات مع العملاء.
                  </p>
                </li>
                <li>
                  <strong>استشارات تسويق رقمي للشركات الناشئة والمؤسسات:</strong>
                  <p className="mr-6 mt-1">
                    تقديم خطط تسويق شاملة مع تحليل السوق والمنافسين، وتدريب فرق العمل داخليًا.
                  </p>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>تواصل معنا</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center">
                <Mail className="h-5 w-5 ml-2" />
                <a href="mailto:hossam@kawaser.net" className="text-blue-600 hover:underline">
                  hossam@kawaser.net
                </a>
              </div>
              
              <Button asChild className="w-full mt-4">
                <Link to="/contact">
                  <Mail className="ml-2 h-4 w-4" /> اتصل بنا
                </Link>
              </Button>
              
              <Button variant="outline" className="w-full mt-2" asChild>
                <a href="https://kawaser.net" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="ml-2 h-4 w-4" /> زيارة موقع الشركة
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
