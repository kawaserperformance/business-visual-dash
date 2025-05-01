
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChartBar,
  ChartPie,
  Calculator,
  ArrowRight,
  CheckCircle,
  BarChart,
  Users,
  Lightbulb,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="bg-gradient-to-b from-background to-secondary/5 min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden pb-16 pt-32">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
              منصة تحليل الأعمال والميزانيات
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mb-10">
              حلول متكاملة لتحليل الأعمال، حساب نقطة التعادل، تخطيط وتوزيع الميزانيات الإعلانية، وتحليل التكاليف والربحية
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="gap-2 text-lg bg-primary hover:bg-primary/90">
                <Link to="/dashboard">
                  <span>ابدأ الآن</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 text-lg" asChild>
                <a href="#features">
                  <span>استكشف المميزات</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">مميزات المنصة</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              مجموعة متكاملة من الأدوات التحليلية لمساعدتك على اتخاذ قرارات أعمال مدروسة
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group hover:shadow-md transition-all duration-300 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <ChartBar className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold">تحليل نقطة التعادل</h3>
                <p className="text-muted-foreground">
                  حساب نقطة التعادل لعملك بدقة مع تصور بياني للبيانات يساعدك على فهم متى ستبدأ بتحقيق الربح
                </p>
                <Button variant="link" className="p-0" asChild>
                  <Link to="/break-even">
                    <span>استكشف الأداة</span>
                    <ArrowRight className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-md transition-all duration-300 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <ChartPie className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold">تحليل التكاليف</h3>
                <p className="text-muted-foreground">
                  تحليل شامل للتكاليف مع تصنيفها حسب النوع والقسم، ومقارنة الأداء المالي مع فترات سابقة
                </p>
                <Button variant="link" className="p-0" asChild>
                  <Link to="/costs">
                    <span>استكشف الأداة</span>
                    <ArrowRight className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-md transition-all duration-300 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <Calculator className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold">تخطيط وتوزيع الميزانية</h3>
                <p className="text-muted-foreground">
                  أداة متكاملة لتخطيط وتوزيع الميزانية الإعلانية على المنصات المختلفة مع تحليل العائد على الاستثمار
                </p>
                <Button variant="link" className="p-0" asChild>
                  <Link to="/budget-planner">
                    <span>استكشف الأداة</span>
                    <ArrowRight className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-md transition-all duration-300 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <BarChart className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold">تحليل التسويق</h3>
                <p className="text-muted-foreground">
                  تحليل متقدم لأداء حملاتك التسويقية مع مؤشرات الأداء الرئيسية وقياس العائد على الاستثمار
                </p>
                <Button variant="link" className="p-0" asChild>
                  <Link to="/marketing">
                    <span>استكشف الأداة</span>
                    <ArrowRight className="h-4 w-4 mr-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-md transition-all duration-300 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold">تحليل المبيعات</h3>
                <p className="text-muted-foreground">
                  تحليل بيانات المبيعات وتتبع أداء فريق المبيعات مع توقعات مستقبلية بناءً على البيانات التاريخية
                </p>
                <Button variant="link" className="p-0" disabled>
                  <span>قريباً</span>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="group hover:shadow-md transition-all duration-300 hover:border-primary/50">
              <CardContent className="p-6 space-y-4">
                <div className="h-14 w-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                  <Lightbulb className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold">التوصيات الذكية</h3>
                <p className="text-muted-foreground">
                  توصيات مخصصة بناءً على بيانات عملك لتحسين الأداء وزيادة الربحية واتخاذ قرارات استراتيجية
                </p>
                <Button variant="link" className="p-0" disabled>
                  <span>قريباً</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">لماذا تختار منصتنا؟</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              نوفر حلولاً متكاملة تساعدك على تنمية أعمالك واتخاذ قرارات مبنية على البيانات
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">تحليلات متكاملة</h3>
                  <p className="text-muted-foreground">
                    منصة شاملة تجمع بين تحليل الأعمال والميزانيات والتسويق لرؤية كاملة عن أداء عملك
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">سهولة الاستخدام</h3>
                  <p className="text-muted-foreground">
                    واجهة سهلة الاستخدام مصممة للمستخدمين من جميع المستويات، مع تصور بياني متقدم للبيانات
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">تقارير مخصصة</h3>
                  <p className="text-muted-foreground">
                    إمكانية تصدير تقارير مخصصة بتنسيقات متعددة تناسب احتياجاتك وتسهل مشاركة البيانات
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">توصيات وتحسينات</h3>
                  <p className="text-muted-foreground">
                    توصيات مبنية على بياناتك لتحسين الأداء واتخاذ قرارات استراتيجية أفضل لنمو عملك
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">محاكاة سيناريوهات</h3>
                  <p className="text-muted-foreground">
                    اختبر سيناريوهات مختلفة لاتخاذ قرارات أفضل بخصوص ميزانيتك وخططك المستقبلية
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">دعم باللغة العربية</h3>
                  <p className="text-muted-foreground">
                    منصة متوافقة بالكامل مع اللغة العربية لتسهيل العمل على المستخدمين في المنطقة العربية
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-6">ابدأ رحلة نمو أعمالك الآن</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              احصل على تحليل شامل لأعمالك واكتشف فرص النمو والتحسين مع منصتنا المتكاملة
            </p>
            <Button size="lg" asChild className="gap-2 text-lg">
              <Link to="/dashboard">
                <span>الدخول إلى لوحة القيادة</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-bold text-primary">تحليل الأعمال</h3>
              <p className="text-sm text-muted-foreground mt-2">منصة متكاملة لتحليل الأعمال وتخطيط الميزانيات</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link to="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                لوحة القيادة
              </Link>
              <Link to="/break-even" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                نقطة التعادل
              </Link>
              <Link to="/costs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                تحليل التكاليف
              </Link>
              <Link to="/marketing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                تحليل التسويق
              </Link>
              <Link to="/budget-planner" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                تخطيط الميزانية
              </Link>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">&copy; 2025 تحليل الأعمال. جميع الحقوق محفوظة.</p>
            <div className="mt-4 md:mt-0">
              <p className="text-sm text-muted-foreground">تم تطويره بواسطة فريق لوفابل</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
