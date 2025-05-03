
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  Home, Calculator, Info, Settings, RefreshCw, DollarSign, 
  BarChart3, PieChart, LineChart, Share2, Users, ShoppingBag 
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useBusinessContext } from "@/contexts/BusinessContext";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator
} from "@/components/ui/sidebar";

interface SidebarLinkProps {
  to: string;
  icon: React.ElementType;
  text: string;
  active?: boolean;
}

const SidebarLink = ({ to, icon: Icon, text, active }: SidebarLinkProps) => (
  <SidebarMenuItem>
    <SidebarMenuButton asChild tooltip={text} isActive={active}>
      <Link to={to} className="flex items-center">
        <Icon className="h-5 w-5" />
        <span>{text}</span>
      </Link>
    </SidebarMenuButton>
  </SidebarMenuItem>
);

export function DashboardSidebar() {
  const location = useLocation();
  const { isOnline } = useBusinessContext();
  
  const isActive = (path: string) => location.pathname === path;

  const linkGroups = [
    {
      title: "عام",
      links: [
        { to: "/", icon: Home, text: "الرئيسية" },
        { to: "/business-info", icon: Info, text: "بيانات النشاط" },
        { to: "/data-relationships", icon: Share2, text: "علاقات البيانات" },
      ]
    },
    {
      title: "التحليل المالي",
      links: [
        { to: "/costs", icon: DollarSign, text: "التكاليف" },
        { to: "/break-even", icon: Calculator, text: "نقطة التعادل" },
      ]
    },
    {
      title: "التسويق",
      links: [
        { to: "/marketing", icon: BarChart3, text: "التسويق" },
        { to: "/advertising-budget", icon: PieChart, text: "ميزانية الإعلان" },
        { to: "/ad-budget-allocation", icon: LineChart, text: "توزيع الميزانية" },
      ]
    },
    {
      title: "أدوات تنظيم الأعمال",
      links: [
        { to: "/business-rules", icon: Users, text: "قواعد الأعمال" },
        { to: "/inventory", icon: ShoppingBag, text: "إدارة المخزون" },
      ]
    }
  ];

  return (
    <Sidebar>
      <SidebarContent>
        {linkGroups.map((group, index) => (
          <React.Fragment key={index}>
            <SidebarGroup>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.links.map((link) => (
                    <SidebarLink
                      key={link.to}
                      to={link.to}
                      icon={link.icon}
                      text={link.text}
                      active={isActive(link.to)}
                    />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            {index < linkGroups.length - 1 && <SidebarSeparator />}
          </React.Fragment>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <div className="px-3 py-2">
          <div className={cn(
            "flex items-center justify-center px-3 py-2 rounded-md mb-1",
            isOnline ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" : 
                     "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
          )}>
            <RefreshCw className="h-4 w-4 ml-2" />
            <span className="text-xs">{isOnline ? "متصل بالانترنت" : "غير متصل"}</span>
          </div>
          
          <SidebarMenuButton asChild tooltip="الإعدادات" isActive={isActive("/settings")}>
            <Link to="/settings" className="flex items-center">
              <Settings className="h-5 w-5" />
              <span>الإعدادات</span>
            </Link>
          </SidebarMenuButton>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
