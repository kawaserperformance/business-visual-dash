
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Calculator, Info, Settings, RefreshCw, DollarSign, BarChart3, PieChart, LineChart, Share2, Users, ShoppingBag, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { useBusinessContext } from "@/contexts/BusinessContext";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export interface DashboardSidebarProps {
  open: boolean;
}

interface SidebarLinkProps {
  to: string;
  icon: React.ElementType;
  text: string;
  active?: boolean;
  open: boolean;
}

const SidebarLink = ({
  to,
  icon: Icon,
  text,
  active,
  open
}: SidebarLinkProps) => (
  <TooltipProvider delayDuration={300}>
    <Tooltip>
      <TooltipTrigger asChild>
        <Link 
          to={to} 
          className={cn(
            buttonVariants({
              variant: active ? "secondary" : "ghost"
            }), 
            "justify-start h-10 w-full transition-all duration-300", 
            !open && "px-2 justify-center"
          )}
        >
          <Icon className={cn("h-5 w-5", open ? "mr-2" : "mx-auto")} />
          {open && <span>{text}</span>}
        </Link>
      </TooltipTrigger>
      {!open && <TooltipContent side="right">{text}</TooltipContent>}
    </Tooltip>
  </TooltipProvider>
);

export function DashboardSidebar({
  open
}: DashboardSidebarProps) {
  const location = useLocation();
  const { isOnline } = useBusinessContext();
  
  const isActive = (path: string) => location.pathname === path;
  
  const linkGroups = [
    {
      title: "عام",
      links: [
        {
          to: "/",
          icon: Home,
          text: "الرئيسية"
        }, 
        {
          to: "/business-info",
          icon: Info,
          text: "بيانات النشاط"
        }, 
        {
          to: "/data-relationships",
          icon: Share2,
          text: "علاقات البيانات"
        }
      ]
    },
    {
      title: "التحليل المالي",
      links: [
        {
          to: "/costs",
          icon: DollarSign,
          text: "التكاليف"
        }, 
        {
          to: "/break-even",
          icon: Calculator,
          text: "نقطة التعادل"
        }
      ]
    },
    {
      title: "التسويق",
      links: [
        {
          to: "/marketing",
          icon: BarChart3,
          text: "التسويق"
        }, 
        {
          to: "/advertising-budget",
          icon: PieChart,
          text: "ميزانية الإعلان"
        }, 
        {
          to: "/ad-budget-allocation",
          icon: LineChart,
          text: "توزيع الميزانية"
        }
      ]
    },
    {
      title: "أدوات تنظيم الأعمال",
      links: [
        {
          to: "/business-rules",
          icon: Users,
          text: "قواعد الأعمال"
        }, 
        {
          to: "/inventory",
          icon: ShoppingBag,
          text: "إدارة المخزون"
        }
      ]
    },
    {
      title: "شركة كواسر",
      links: [
        {
          to: "/about",
          icon: Info,
          text: "حول الأداة"
        }, 
        {
          to: "/contact",
          icon: Mail,
          text: "اتصل بنا"
        }
      ]
    }
  ];

  return (
    <aside 
      className={cn(
        "h-full bg-white dark:bg-gray-950 border-l transition-all duration-300 ease-in-out overflow-y-auto py-6 flex flex-col shadow-sm z-20 fixed top-0 bottom-0", 
        open ? "w-64 right-0" : "w-14 -right-0 hover:right-0 md:right-0"
      )}
    >
      <div className="flex flex-col flex-1 px-3 space-y-1">
        {linkGroups.map((group, index) => (
          <div key={index} className="space-y-1">
            {open && (
              <div className="px-4 py-2">
                <h2 className="text-xs text-muted-foreground font-medium">{group.title}</h2>
              </div>
            )}
            
            {group.links.map(link => (
              <SidebarLink 
                key={link.to} 
                to={link.to} 
                icon={link.icon} 
                text={link.text} 
                active={isActive(link.to)} 
                open={open} 
              />
            ))}
            
            {index < linkGroups.length - 1 && (
              <div className="my-2 border-t border-gray-200 dark:border-gray-800" />
            )}
          </div>
        ))}
      </div>
      
      {/* Status and Settings Section */}
      <div className="mt-auto px-3 py-2">
        {/* Connection Status */}
        <div className={cn(
          "flex items-center px-3 py-2 rounded-md mb-1", 
          isOnline 
            ? "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" 
            : "bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400"
        )}>
          {open ? (
            <div className="flex items-center text-xs">
              <RefreshCw className="h-3 w-3 ml-1" />
              <span>{isOnline ? "متصل بالانترنت" : "غير متصل"}</span>
            </div>
          ) : (
            <div className="mx-auto">
              <RefreshCw className={cn(
                "h-4 w-4", 
                isOnline ? "text-green-600" : "text-amber-600"
              )} />
            </div>
          )}
        </div>
        
        {/* Settings Link */}
        <TooltipProvider delayDuration={300}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link 
                to="/settings" 
                className={cn(
                  buttonVariants({
                    variant: isActive("/settings") ? "secondary" : "ghost"
                  }), 
                  "justify-start h-10 w-full", 
                  !open && "px-2 justify-center"
                )}
              >
                <Settings className={cn("h-5 w-5", open ? "mr-2" : "mx-auto")} />
                {open && <span>الإعدادات</span>}
              </Link>
            </TooltipTrigger>
            {!open && <TooltipContent side="right">الإعدادات</TooltipContent>}
          </Tooltip>
        </TooltipProvider>
      </div>
      
      {/* Kawaser Logo */}
      {open && (
        <div className="px-3 py-4 border-t border-gray-200 dark:border-gray-800 flex justify-center">
          <Link to="/about">
            <img 
              alt="شعار كواسر" 
              className="h-10 w-auto object-contain" 
              src="/lovable-uploads/33b8b38d-7678-4c62-b9b6-341131484131.png" 
            />
          </Link>
        </div>
      )}
    </aside>
  );
}
