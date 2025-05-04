
import React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { navigationConfig } from "@/components/dashboard/NavigationLinks";
import {
  Database,
  BarChart,
  Target,
  FileText,
  Package,
  Home,
  ChevronDown,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResponsive } from "@/hooks/use-responsive";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const TopNavigationMenu = () => {
  const location = useLocation();
  const { isMobile } = useResponsive();

  // Group navigation items by section
  const sections = navigationConfig.reduce((acc, item) => {
    const section = item.section || "other";
    if (!acc[section]) {
      acc[section] = [];
    }
    acc[section].push(item);
    return acc;
  }, {} as Record<string, typeof navigationConfig>);

  // Check if a route is active
  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    // Check if this is a business-info subpage
    if (href.startsWith("/business-info") && location.pathname.startsWith("/business-info")) {
      return href === location.pathname;
    }
    
    return location.pathname.startsWith(href);
  };

  if (isMobile) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="ml-2">
            <Home className="h-4 w-4 mr-2" />
            القائمة
            <ChevronDown className="h-4 w-4 ml-2" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          {/* الصفحات الرئيسية */}
          {sections.main?.map((item) => (
            <DropdownMenuItem key={item.href} asChild>
              <Link to={item.href} className="flex items-center">
                <item.icon className="h-4 w-4 ml-2" />
                <span>{item.label}</span>
              </Link>
            </DropdownMenuItem>
          ))}
          
          {/* قسم بيانات النشاط */}
          {sections.business && (
            <>
              <DropdownMenuItem className="font-semibold text-xs text-muted-foreground" disabled>
                بيانات النشاط
              </DropdownMenuItem>
              {sections.business.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link to={item.href} className="flex items-center mr-2">
                    <item.icon className="h-4 w-4 ml-2" />
                    <span>{item.label}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
              
              {/* الصفحات الفرعية لبيانات النشاط */}
              {sections.business_sub && sections.business_sub.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link to={item.href} className="flex items-center mr-4">
                    <item.icon className="h-3.5 w-3.5 ml-2" />
                    <span>{item.label}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </>
          )}
          
          {/* قسم التحليلات */}
          {sections.analysis && (
            <>
              <DropdownMenuItem className="font-semibold text-xs text-muted-foreground" disabled>
                التحليلات
              </DropdownMenuItem>
              {sections.analysis.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link to={item.href} className="flex items-center">
                    <item.icon className="h-4 w-4 ml-2" />
                    <span>{item.label}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </>
          )}
          
          {/* قسم الإدارة والإعدادات */}
          {sections.management && (
            <>
              <DropdownMenuItem className="font-semibold text-xs text-muted-foreground" disabled>
                الإدارة
              </DropdownMenuItem>
              {sections.management.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link to={item.href} className="flex items-center">
                    <item.icon className="h-4 w-4 ml-2" />
                    <span>{item.label}</span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </>
          )}
          
          {/* الإعدادات */}
          {sections.settings && sections.settings.map((item) => (
            <DropdownMenuItem key={item.href} asChild>
              <Link to={item.href} className="flex items-center">
                <item.icon className="h-4 w-4 ml-2" />
                <span>{item.label}</span>
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <NavigationMenu className="mx-2 max-w-full justify-start">
      <NavigationMenuList className="space-x-2 rtl:space-x-reverse">
        {/* الصفحة الرئيسية */}
        <NavigationMenuItem>
          <Link to="/">
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                isActiveRoute("/") ? "bg-accent text-accent-foreground" : ""
              )}
            >
              <Home className="h-4 w-4 ml-2" />
              الرئيسية
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        {/* قائمة بيانات النشاط */}
        <NavigationMenuItem>
          <NavigationMenuTrigger 
            className={cn(
              isActiveRoute("/business-info") ? "bg-accent text-accent-foreground" : ""
            )}
          >
            <Database className="h-4 w-4 ml-2" />
            بيانات النشاط
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
              <div>
                <Link
                  to="/business-info/summary"
                  className={cn(
                    "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                    isActiveRoute("/business-info/summary") ? "bg-accent text-accent-foreground" : ""
                  )}
                >
                  <div className="text-sm font-medium">ملخص البيانات</div>
                  <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                    عرض ملخص شامل لبيانات النشاط التجاري
                  </p>
                </Link>
              </div>

              {sections.business_sub?.map((item) => (
                <div key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                      isActiveRoute(item.href) ? "bg-accent text-accent-foreground" : ""
                    )}
                  >
                    <div className="flex items-center">
                      <item.icon className="h-4 w-4 ml-2" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* قائمة التحليلات */}
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              isActiveRoute("/break-even") || 
              isActiveRoute("/marketing") || 
              isActiveRoute("/ad-budget-allocation") 
                ? "bg-accent text-accent-foreground" 
                : ""
            )}
          >
            <BarChart className="h-4 w-4 ml-2" />
            التحليلات
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-2 p-4">
              {sections.analysis?.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      "block select-none rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                      isActiveRoute(item.href) ? "bg-accent text-accent-foreground" : ""
                    )}
                  >
                    <div className="flex items-center">
                      <item.icon className="h-4 w-4 ml-2" />
                      <span>{item.label}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* قائمة الإدارة */}
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              isActiveRoute("/business-rules") || 
              isActiveRoute("/inventory") || 
              isActiveRoute("/data-relationships") 
                ? "bg-accent text-accent-foreground" 
                : ""
            )}
          >
            <FileText className="h-4 w-4 ml-2" />
            الإدارة
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-2 p-4">
              {sections.management?.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      "block select-none rounded-md p-2 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                      isActiveRoute(item.href) ? "bg-accent text-accent-foreground" : ""
                    )}
                  >
                    <div className="flex items-center">
                      <item.icon className="h-4 w-4 ml-2" />
                      <span>{item.label}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* الإعدادات */}
        <NavigationMenuItem>
          <Link to="/settings">
            <NavigationMenuLink
              className={cn(
                navigationMenuTriggerStyle(),
                isActiveRoute("/settings") ? "bg-accent text-accent-foreground" : ""
              )}
            >
              <Settings className="h-4 w-4 ml-2" />
              الإعدادات
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
