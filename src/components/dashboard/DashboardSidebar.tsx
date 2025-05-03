
import React from "react";
import { NavLink } from "react-router-dom";
import {
  Home,
  ChartPieIcon,
  LineChart,
  Database,
  Settings,
  ListPlus,
  DollarSign,
  FileBarChart,
  BarChart3,
  Search,
  Target,
  Info,
  Phone,
  Layers,
  Menu
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import { useDataSync } from "@/contexts/DataSyncContext";
import { UserProfileButton } from "@/components/auth/UserProfileButton";
import { Button } from "@/components/ui/button";

interface DashboardSidebarProps {
  open: boolean;
}

export function DashboardSidebar({ open = true }: DashboardSidebarProps) {
  const { user } = useAuth();
  const { isOnline } = useDataSync();
  
  const baseStyles = "transition-all duration-300 ease-in-out fixed top-0 h-screen bg-card border-l border-border z-20 rtl:border-r rtl:border-l-0 overflow-hidden";
  const openStyles = "w-64 right-0";
  const closedStyles = "w-14 right-0";

  return (
    <div className={cn(baseStyles, open ? openStyles : closedStyles)}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 px-4 border-b">
          {open ? (
            <h1 className="font-bold text-xl">لوحة التحكم</h1>
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </div>
        
        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="space-y-1 px-3">
            <NavItem to="/" icon={<Home />} label="الرئيسية" open={open} />
            <NavItem to="/costs" icon={<BarChart3 />} label="التكاليف والأرباح" open={open} />
            <NavItem to="/break-even" icon={<ChartPieIcon />} label="نقطة التعادل" open={open} />
            <NavItem to="/marketing" icon={<Target />} label="التسويق" open={open} />
            
            {/* مجموعة بيانات النشاط التجاري */}
            <div className={cn("mb-2 mt-6", open ? "px-3" : "text-center")}>
              {open ? (
                <p className="text-xs font-semibold text-muted-foreground">بيانات النشاط</p>
              ) : (
                <div className="border-t border-border w-8 mx-auto"></div>
              )}
            </div>
            
            <NavItem to="/business-info/summary" icon={<Database />} label="ملخص البيانات" open={open} />
            <NavItem to="/business-info/basic-info" icon={<FileBarChart />} label="المعلومات الأساسية" open={open} className="pl-3 pr-7" subItem />
            <NavItem to="/business-info/products-services" icon={<Layers />} label="المنتجات والخدمات" open={open} className="pl-3 pr-7" subItem />
            <NavItem to="/business-info/market-info" icon={<Search />} label="بيانات السوق" open={open} className="pl-3 pr-7" subItem />
            <NavItem to="/business-info/financial-plan" icon={<DollarSign />} label="التخطيط المالي" open={open} className="pl-3 pr-7" subItem />
            <NavItem to="/business-info/marketing-strategy" icon={<Target />} label="استراتيجية التسويق" open={open} className="pl-3 pr-7" subItem />
            
            <NavItem to="/ad-budget-allocation" icon={<LineChart />} label="توزيع الميزانية" open={open} />
            <NavItem to="/business-rules" icon={<ListPlus />} label="القواعد" open={open} />
            <NavItem to="/data-relationships" icon={<Layers />} label="علاقات البيانات" open={open} />
            
            {/* مجموعة الإعدادات والمعلومات */}
            <div className={cn("mb-2 mt-6", open ? "px-3" : "text-center")}>
              {open ? (
                <p className="text-xs font-semibold text-muted-foreground">الإعدادات</p>
              ) : (
                <div className="border-t border-border w-8 mx-auto"></div>
              )}
            </div>
            
            <NavItem to="/settings" icon={<Settings />} label="الإعدادات" open={open} />
            <NavItem to="/about" icon={<Info />} label="حول التطبيق" open={open} />
            <NavItem to="/contact" icon={<Phone />} label="اتصل بنا" open={open} />
          </div>
        </nav>
        
        <div className="p-4 border-t">
          {open ? (
            <UserProfileButton />
          ) : (
            <div className="flex justify-center">
              <Button size="icon" variant="ghost">
                {user?.email?.charAt(0).toUpperCase() || "?"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  open: boolean;
  className?: string;
  subItem?: boolean;
}

function NavItem({ to, icon, label, open, className, subItem = false }: NavItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn(
        "flex items-center gap-3 p-2 rounded-md transition-colors",
        isActive 
          ? "bg-primary/10 text-primary" 
          : "hover:bg-muted",
        !open && "justify-center",
        subItem && open && "border-r-2 border-border/50 text-sm",
        className
      )}
    >
      <div className={cn(subItem && "text-muted-foreground", "h-5 w-5")}>{icon}</div>
      {open && <span className={cn(subItem && "text-muted-foreground")}>{label}</span>}
    </NavLink>
  );
}
