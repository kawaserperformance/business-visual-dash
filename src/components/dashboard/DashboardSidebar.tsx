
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
        "bg-sidebar border-r border-gray-200 fixed inset-y-0 left-0 z-20 w-64 transform transition-transform duration-200 ease-in-out md:translate-x-0 md:static md:inset-auto md:flex-shrink-0",
        open ? "translate-x-0" : "-translate-x-full",
        className
      )}
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 border-b border-gray-200">
          <Link to="/" className="flex items-center">
            <h2 className="text-xl font-bold text-primary">تحليل الأعمال</h2>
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
                  ? "bg-secondary/20 text-primary hover:bg-secondary/30"
                  : "text-muted-foreground hover:bg-secondary/10"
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
        <div className="p-4 border-t border-gray-200">
          <Button variant="outline" asChild className="w-full">
            <Link to="/">
              العودة للصفحة الرئيسية
            </Link>
          </Button>
        </div>
      </div>
    </aside>
  );
}
