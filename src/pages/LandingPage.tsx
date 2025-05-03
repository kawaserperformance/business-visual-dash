
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ExternalLink } from "lucide-react";

export default function LandingPage() {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex flex-col">
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold">تحليل الأعمال</h1>
        <div>
          {user ? (
            <Button asChild>
              <Link to="/dashboard">لوحة التحكم</Link>
            </Button>
          ) : (
            <Button asChild>
              <Link to="/auth">تسجيل الدخول</Link>
            </Button>
          )}
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-16 text-center flex-1">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">أدوات تحليل الأعمال والربحية</h2>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          حلول متكاملة لحساب نقطة التعادل وتحليل التكاليف وتخطيط الميزانية التسويقية لمشروعك
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {user ? (
            <Button size="lg" asChild className="text-lg">
              <Link to="/dashboard">الذهاب إلى لوحة التحكم</Link>
            </Button>
          ) : (
            <>
              <Button size="lg" asChild className="text-lg">
                <Link to="/auth">تسجيل الدخول</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg">
                <Link to="/how-to-use">كيفية الاستخدام</Link>
              </Button>
            </>
          )}
        </div>
      </main>
      
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">نقطة التعادل</h3>
            <p>حساب نقطة التعادل لمشروعك بدقة وتحليل المبيعات المطلوبة لتغطية التكاليف</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">تحليل التكاليف</h3>
            <p>تفصيل وتصنيف التكاليف الثابتة والمتغيرة وتحليلها لتحسين الربحية</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-4">استراتيجية التسويق</h3>
            <p>تخطيط وتوزيع الميزانية التسويقية على القنوات المختلفة بشكل فعال</p>
          </div>
        </div>
      </section>
      
      <footer className="bg-white py-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img 
                src="/lovable-uploads/kawaser-logo.jpg" 
                alt="شعار كواسر" 
                className="h-12 w-auto object-contain" 
              />
              <div className="text-center md:text-right">
                <p className="text-sm font-medium">تم التطوير بواسطة كواسر للتسويق الرقمي وتحسين الأداء</p>
                <p className="text-xs text-gray-600">جميع الحقوق محفوظة © 2023</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
              <Link to="/about" className="text-gray-700 hover:text-blue-600 text-sm">
                حول الأداة
              </Link>
              <Link to="/contact" className="text-gray-700 hover:text-blue-600 text-sm">
                اتصل بنا
              </Link>
              <a 
                href="https://kawaser.net" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-700 hover:text-blue-600 text-sm flex items-center"
              >
                زيارة موقع الشركة <ExternalLink className="mr-1 h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
