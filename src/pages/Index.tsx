
import React from "react";
import { DashboardIntro } from "@/components/dashboard/DashboardIntro";
import { QuickAccessTools } from "@/components/dashboard/QuickAccessTools";
import { QuickStats } from "@/components/dashboard/QuickStats";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, BarChart, PieChart } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div dir="rtl" className="space-y-6">
      <DashboardIntro 
        title="لوحة القيادة" 
        subtitle="مرحباً بك في لوحة تحليل الأعمال، استخدم الأدوات المتاحة لتحسين أداء عملك"
      />
      
      {/* Quick Access Section */}
      <section>
        <Card className="bg-white dark:bg-gray-800/60 shadow-sm border-none">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium">أدوات سريعة</CardTitle>
          </CardHeader>
          <CardContent>
            <QuickAccessTools />
          </CardContent>
        </Card>
      </section>
      
      {/* Quick Stats */}
      <QuickStats />
      
      {/* Analysis Links */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold mb-4">التحليلات الرئيسية</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/break-even" className="group">
            <Card className="bg-white dark:bg-gray-800/60 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary hover:shadow-md transition-all duration-300">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <LineChart className="h-6 w-6" />
                </div>
                <h3 className="font-medium text-lg mb-2">نقطة التعادل</h3>
                <p className="text-muted-foreground text-sm">تحليل نقطة التعادل لمشروعك وحساب الإيرادات اللازمة لتحقيق الأرباح</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/marketing" className="group">
            <Card className="bg-white dark:bg-gray-800/60 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary hover:shadow-md transition-all duration-300">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <BarChart className="h-6 w-6" />
                </div>
                <h3 className="font-medium text-lg mb-2">التسويق والإعلان</h3>
                <p className="text-muted-foreground text-sm">تحليل فعالية حملاتك التسويقية وتحسين استراتيجيات التسويق</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/ad-budget-allocation" className="group">
            <Card className="bg-white dark:bg-gray-800/60 shadow-sm border border-gray-100 dark:border-gray-700 hover:border-primary hover:shadow-md transition-all duration-300">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                  <PieChart className="h-6 w-6" />
                </div>
                <h3 className="font-medium text-lg mb-2">توزيع الميزانية الإعلانية</h3>
                <p className="text-muted-foreground text-sm">تخطيط وتوزيع الميزانية الإعلانية بشكل فعال عبر القنوات المختلفة</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
