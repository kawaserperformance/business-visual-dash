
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
  Edit,
  Database,
  Target,
  BarChart,
  Search,
  DollarSign
} from "lucide-react";

interface NavigationConfig {
  label: string;
  href: string;
  icon: React.ElementType;
  section?: string;
  activeIcon?: React.ElementType;
  disabled?: boolean;
}

export const navigationConfig: NavigationConfig[] = [
  {
    label: "الرئيسية",
    href: "/",
    icon: Home,
    section: "main"
  },
  {
    label: "بيانات النشاط",
    href: "/business-info/summary",
    icon: Database,
    section: "business"
  },
  {
    label: "المعلومات الأساسية",
    href: "/business-info/basic-info",
    icon: Building,
    section: "business_sub"
  },
  {
    label: "المنتجات والخدمات",
    href: "/business-info/products-services",
    icon: Package,
    section: "business_sub"
  },
  {
    label: "بيانات السوق",
    href: "/business-info/market-info",
    icon: Search,
    section: "business_sub"
  },
  {
    label: "التخطيط المالي",
    href: "/business-info/financial-plan",
    icon: DollarSign,
    section: "business_sub"
  },
  {
    label: "استراتيجية التسويق",
    href: "/business-info/marketing-strategy",
    icon: Target,
    section: "business_sub"
  },
  {
    label: "تعديل البيانات",
    href: "/unified-business-edit",
    icon: Edit,
    section: "business"
  },
  {
    label: "نقطة التعادل",
    href: "/break-even",
    icon: LineChart,
    section: "analysis"
  },
  {
    label: "التسويق والإعلان",
    href: "/marketing",
    icon: BarChart2,
    section: "analysis"
  },
  {
    label: "توزيع الميزانية الإعلانية",
    href: "/ad-budget-allocation",
    icon: PieChart,
    section: "analysis"
  },
  {
    label: "قواعد العمل",
    href: "/business-rules",
    icon: FileText,
    section: "management"
  },
  {
    label: "المخزون",
    href: "/inventory",
    icon: Package,
    section: "management"
  },
  {
    label: "علاقات البيانات",
    href: "/data-relationships",
    icon: Folders,
    section: "management"
  },
  {
    label: "الإعدادات",
    href: "/settings",
    icon: Settings,
    section: "settings"
  }
];

interface NavigationLinksProps {
  className?: string;
}

export function NavigationLinks({ className }: NavigationLinksProps) {
  const navigate = useNavigate();
  
  // Group navigation items by section
  const sections = navigationConfig.reduce((acc, item) => {
    const section = item.section || "other";
    if (!acc[section]) {
      acc[section] = [];
    }
    acc[section].push(item);
    return acc;
  }, {} as Record<string, NavigationConfig[]>);
  
  // Define section titles
  const sectionTitles: Record<string, string> = {
    main: "",
    business: "بيانات النشاط",
    business_sub: "",
    analysis: "التحليلات",
    management: "الإدارة",
    settings: ""
  };
  
  return (
    <div className={cn("flex flex-col space-y-1", className)}>
      {Object.entries(sections).map(([sectionKey, items]) => (
        <div key={sectionKey} className="mb-2">
          {sectionTitles[sectionKey] && sectionKey !== "business_sub" && (
            <h3 className="text-xs font-medium text-muted-foreground px-3 py-2">
              {sectionTitles[sectionKey]}
            </h3>
          )}
          
          <div className="space-y-1">
            {items.map((item) => (
              <NavLink
                key={item.label}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-secondary/70 hover:text-foreground",
                    isActive ? "bg-secondary text-foreground" : "text-muted-foreground",
                    item.section === "business_sub" ? "pl-6" : ""
                  )
                }
              >
                <item.icon className={cn("mr-2 h-4 w-4", item.section === "business_sub" ? "h-3.5 w-3.5" : "")} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
