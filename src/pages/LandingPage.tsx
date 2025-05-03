
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function LandingPage() {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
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
      
      <main className="container mx-auto px-4 py-16 text-center">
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
      
      <footer className="bg-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-gray-600">© تحليل الأعمال والربحية 2023. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
