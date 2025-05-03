
import React from "react";
import { Button } from "@/components/ui/button";
import { ChartBar, ChartPie, Home, Settings, Calculator, HelpCircle, Database } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocation, Link } from "react-router-dom";

interface DashboardSidebarProps {
  className?: string;
  open?: boolean;
}

export function DashboardSidebar({ className, open = true }: DashboardSidebarProps) {
  const location = useLocation();
  
  const menuItems = [
    { icon: Home, label: "لوحة القيادة", path: "/dashboard" },
    { icon: Database, label: "مركز المعلومات", path: "/business-info" },
    { icon: ChartBar, label: "نقطة التعادل", path: "/break-even" },
    { icon: ChartPie, label: "تحليل التكاليف", path: "/costs" },
    { icon: ChartBar, label: "تحليل التسويق", path: "/marketing" },
    { icon: Calculator, label: "تخطيط وتوزيع الميزانية", path: "/budget-planner" },
    { icon: HelpCircle, label: "دليل الاستخدام", path: "/how-to-use" },
    { icon: Settings, label: "الإعدادات", path: "/settings" },
  ];

  // Detect screen size
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <aside
      className={cn(
        "bg-custom-navy text-custom-white border-r border-custom-navy/20 fixed inset-y-0 right-0 z-20 w-64 transform transition-transform duration-200 ease-in-out md:translate-x-0 md:static md:inset-auto md:flex-shrink-0",
        open ? "translate-x-0" : "translate-x-full",
        isMobile && "w-48", // Use smaller width on mobile
        className
      )}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 border-b border-custom-purple/30">
          <Link to="/" className="flex items-center">
            <h2 className="text-base md:text-xl font-bold text-custom-green">تحليل الأعمال</h2>
          </Link>
        </div>
        <nav className="flex-1 px-1 md:px-2 py-2 md:py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              variant={location.pathname === item.path ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start text-right px-1.5 md:px-3 py-1.5 md:py-2",
                location.pathname === item.path
                  ? "bg-custom-green/20 text-custom-green hover:bg-custom-green/30"
                  : "text-custom-gray hover:bg-custom-purple/10 hover:text-custom-white",
                isMobile ? "text-xs" : "text-sm"
              )}
              asChild
            >
              <Link to={item.path}>
                <item.icon className="ml-1.5 h-4 w-4" />
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="p-2 md:p-4 border-t border-custom-purple/30">
          <Button 
            variant="outline" 
            asChild 
            className="w-full bg-transparent border-custom-green/50 text-custom-white hover:bg-custom-green/10 text-xs md:text-sm py-1 md:py-2"
          >
            <Link to="/">
              العودة للصفحة الرئيسية
            </Link>
          </Button>
        </div>
      </div>
    </aside>
  );
}
