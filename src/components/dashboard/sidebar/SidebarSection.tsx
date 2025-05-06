
import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton
} from "@/components/ui/sidebar";

interface SidebarSectionProps {
  title?: string;
  items: Array<{
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    section?: string;
  }>;
  subItems?: Array<{
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }>;
  parentRoute?: string;
}

export function SidebarSection({ title, items, subItems, parentRoute }: SidebarSectionProps) {
  const location = useLocation();
  
  // Check if a route is active
  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    if (href === "/unified-business-edit" && location.pathname === "/unified-business-edit") {
      return true;
    }
    if (href.startsWith("/business-info") && location.pathname.startsWith("/business-info")) {
      return href === location.pathname;
    }
    
    return location.pathname.startsWith(href);
  };
  
  return (
    <SidebarGroup>
      {title && <SidebarGroupLabel>{title}</SidebarGroupLabel>}
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton 
                asChild 
                isActive={isActiveRoute(item.href)}
                tooltip={item.label}
              >
                <Link to={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
              
              {/* Sub menu items (if this is a parent item and we have subitems) */}
              {item.href === parentRoute && subItems && subItems.length > 0 && (
                <SidebarMenuSub>
                  {subItems.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.href}>
                      <SidebarMenuSubButton
                        asChild
                        isActive={isActiveRoute(subItem.href)}
                      >
                        <Link to={subItem.href}>
                          <subItem.icon className="h-4 w-4" />
                          <span>{subItem.label}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
