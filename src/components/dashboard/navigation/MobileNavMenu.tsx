
import React from "react";
import { useLocation, Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Home, ChevronDown } from "lucide-react";
import { navigationConfig } from "@/components/dashboard/NavigationLinks";

export const MobileNavMenu = () => {
  const location = useLocation();
  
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
};
