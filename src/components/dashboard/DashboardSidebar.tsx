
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

  return (
    <aside
      className={cn(
        "bg-custom-navy text-custom-white border-r border-custom-navy/20 fixed inset-y-0 left-0 z-20 w-64 transform transition-transform duration-200 ease-in-out md:translate-x-0 md:static md:inset-auto md:flex-shrink-0",
        open ? "translate-x-0" : "-translate-x-full",
        className
      )}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 border-b border-custom-purple/30">
          <Link to="/" className="flex items-center">
            <h2 className="text-xl font-bold text-custom-green">تحليل الأعمال</h2>
          </Link>
        </div>
        <nav className="flex-1 px-2 py-4 space-y-1">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              variant={location.pathname === item.path ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start text-right",
                location.pathname === item.path
                  ? "bg-custom-green/20 text-custom-green hover:bg-custom-green/30"
                  : "text-custom-gray hover:bg-custom-purple/10 hover:text-custom-white"
              )}
              asChild
            >
              <Link to={item.path}>
                <item.icon className="ml-2 h-5 w-5" />
                {item.label}
              </Link>
            </Button>
          ))}
        </nav>
        <div className="p-4 border-t border-custom-purple/30">
          <Button variant="outline" asChild className="w-full bg-transparent border-custom-green/50 text-custom-white hover:bg-custom-green/10">
            <Link to="/">
              العودة للصفحة الرئيسية
            </Link>
          </Button>
        </div>
      </div>
    </aside>
  );
}
