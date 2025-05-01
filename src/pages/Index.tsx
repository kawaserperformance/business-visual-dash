
import React from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChartBar, ChartPie, Calculator, ArrowRight, BarChart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <DashboardLayout>
      <div dir="rtl" className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">لوحة القيادة</h2>
          <p className="text-muted-foreground">
            مرحباً بك في لوحة تحليل الأعمال، استخدم الأدوات المتاحة لتحسين أداء عملك واتخاذ قرارات مدروسة
          </p>
        </div>

        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-lg border bg-gradient-to-r from-primary/10 to-purple-500/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">تحليل شامل لأعمالك</h3>
              <p className="text-muted-foreground">
                استكشف أدواتنا المتنوعة لتحليل نقطة التعادل، تحليل التكاليف، تخطيط الميزانيات الإعلانية
                وتحليل الأداء التسويقي لتحقيق أقصى استفادة من استثماراتك.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/guided-input">ابدأ التحليل الآن</Link>
                </Button>
                <Button variant="outline">استكشف الأدوات</Button>
              </div>
            </div>
            <div className="hidden md:flex items-center justify-center">
              <img
                src="/business_analytics.jpg"
                alt="تحليل الأعمال"
                className="max-h-60 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Quick Access Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-md transition-all duration-300 hover:border-primary/50">
            <CardHeader className="pb-2">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <ChartBarBig className="h-6 w-6 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <CardTitle>نقطة التعادل</CardTitle>
              <p className="text-sm text-muted-foreground">
                حساب نقطة التعادل لمشروعك ومعرفة متى ستبدأ بتحقيق الأرباح
              </p>
              <Button variant="link" className="p-0" asChild>
                <Link to="/break-even">
                  <span>فتح الأداة</span>
                  <ArrowRight className="h-4 w-4 mr-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all duration-300 hover:border-primary/50">
            <CardHeader className="pb-2">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <ChartPie className="h-6 w-6 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <CardTitle>تحليل التكاليف</CardTitle>
              <p className="text-sm text-muted-foreground">
                تحليل شامل للتكاليف وتتبع مصادر الإنفاق لتحسين الكفاءة المالية
              </p>
              <Button variant="link" className="p-0" asChild>
                <Link to="/costs">
                  <span>فتح الأداة</span>
                  <ArrowRight className="h-4 w-4 mr-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all duration-300 hover:border-primary/50">
            <CardHeader className="pb-2">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calculator className="h-6 w-6 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <CardTitle>تخطيط الميزانية</CardTitle>
              <p className="text-sm text-muted-foreground">
                تخطيط وتوزيع الميزانية الإعلانية على المنصات المختلفة بكفاءة
              </p>
              <Button variant="link" className="p-0" asChild>
                <Link to="/budget-planner">
                  <span>فتح الأداة</span>
                  <ArrowRight className="h-4 w-4 mr-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-all duration-300 hover:border-primary/50">
            <CardHeader className="pb-2">
              <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <BarChart className="h-6 w-6 text-primary" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <CardTitle>تحليل التسويق</CardTitle>
              <p className="text-sm text-muted-foreground">
                تحليل أداء حملاتك التسويقية وقياس معدلات التحويل والعائد
              </p>
              <Button variant="link" className="p-0" asChild>
                <Link to="/marketing">
                  <span>فتح الأداة</span>
                  <ArrowRight className="h-4 w-4 mr-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>النشاط الأخير</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-2">
                <div className="space-y-1">
                  <p className="font-medium">تحليل نقطة التعادل</p>
                  <p className="text-sm text-muted-foreground">تم تحديث بيانات المشروع</p>
                </div>
                <div className="text-sm text-muted-foreground">منذ 3 ساعات</div>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <div className="space-y-1">
                  <p className="font-medium">تخطيط الميزانية الإعلانية</p>
                  <p className="text-sm text-muted-foreground">تم إنشاء سيناريو جديد</p>
                </div>
                <div className="text-sm text-muted-foreground">منذ يوم واحد</div>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <div className="space-y-1">
                  <p className="font-medium">تحليل التكاليف</p>
                  <p className="text-sm text-muted-foreground">تم تصدير التقرير الشهري</p>
                </div>
                <div className="text-sm text-muted-foreground">منذ 3 أيام</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">إجمالي المبيعات (الشهر الحالي)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">١٢٣,٤٥٦ ر.س</div>
              <p className="text-xs text-green-500 flex items-center mt-1">
                <span className="inline-block mr-1">▲</span> زيادة بنسبة ١٥٪ عن الشهر السابق
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">متوسط تكلفة الاستحواذ</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">٧٥ ر.س</div>
              <p className="text-xs text-green-500 flex items-center mt-1">
                <span className="inline-block mr-1">▼</span> انخفاض بنسبة ٨٪ عن الشهر السابق
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">العائد على الاستثمار الإعلاني</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">٣,٢x</div>
              <p className="text-xs text-green-500 flex items-center mt-1">
                <span className="inline-block mr-1">▲</span> زيادة بنسبة ١٢٪ عن الشهر السابق
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
