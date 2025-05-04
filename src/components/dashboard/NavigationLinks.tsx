import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { 
  LineChart, 
  BarChart2, 
  Home, 
  Settings, 
  Building, 
  PieChart, 
  FileText, 
  Package, 
  Folders,
  Edit
} from "lucide-react";

interface NavigationConfig {
  label: string;
  href: string;
  icon: React.ElementType;
  activeIcon?: React.ElementType;
  disabled?: boolean;
}

export const navigationConfig: NavigationConfig[] = [
  {
    label: "الرئيسية",
    href: "/",
    icon: Home
  },
  {
    label: "بيانات النشاط",
    href: "/business-info",
    icon: Building
  },
  {
    label: "تعديل البيانات",
    href: "/unified-business-edit",
    icon: Edit
  },
  {
    label: "نقطة التعادل",
    href: "/break-even",
    icon: LineChart
  },
  {
    label: "التسويق والإعلان",
    href: "/marketing",
    icon: BarChart2
  },
  {
    label: "توزيع الميزانية الإعلانية",
    href: "/ad-budget-allocation",
    icon: PieChart
  },
  {
    label: "قواعد العمل",
    href: "/business-rules",
    icon: FileText
  },
  {
    label: "المخزون",
    href: "/inventory",
    icon: Package
  },
  {
    label: "علاقات البيانات",
    href: "/data-relationships",
    icon: Folders
  },
  {
    label: "الإعدادات",
    href: "/settings",
    icon: Settings
  }
];

interface NavigationLinksProps {
  className?: string;
}

export function NavigationLinks({ className }: NavigationLinksProps) {
  const navigate = useNavigate();
  
  return (
    <div className={cn("flex flex-col space-y-1", className)}>
      {navigationConfig.map((item) => (
        <NavLink
          key={item.label}
          to={item.href}
          className={({ isActive }) =>
            cn(
              "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary hover:text-foreground",
              isActive ? "bg-secondary text-foreground" : "text-muted-foreground"
            )
          }
        >
          <item.icon className="mr-2 h-4 w-4" />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </div>
  );
}
