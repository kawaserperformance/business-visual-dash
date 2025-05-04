import React from "react";
import { useLocation, Link } from "react-router-dom";
import { 
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar
} from "@/components/ui/sidebar";
import { navigationConfig } from "@/components/dashboard/NavigationLinks";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";
import UserProfileButton from "@/components/auth/UserProfileButton";

export function NewSidebar() {
  const { user } = useAuth();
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
  
  // Define section titles
  const sectionTitles: Record<string, string> = {
    main: "",
    business: "بيانات النشاط",
    business_sub: "",
    analysis: "التحليلات",
    management: "الإدارة",
    settings: ""
  };

  // Check if a route is active
  const isActiveRoute = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    // Special case for unified business edit
    if (href === "/unified-business-edit" && location.pathname === "/unified-business-edit") {
      return true;
    }
    // Check if this is a business-info subpage
    if (href.startsWith("/business-info") && location.pathname.startsWith("/business-info")) {
      return href === location.pathname;
    }
    
    return location.pathname.startsWith(href);
  };

  try {
    // This will throw if we're not inside a SidebarProvider
    useSidebar();

    return (
      <Sidebar side="right" variant="sidebar" collapsible="icon">
        <SidebarHeader className="p-2 h-16 flex items-center justify-center">
          <h1 className="font-bold text-xl">لوحة التحكم</h1>
        </SidebarHeader>
        
        <SidebarContent className="py-2">
          {/* Main Navigation */}
          {sections.main && (
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sections.main.map((item) => (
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
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          {/* Business Data Section */}
          {sections.business && (
            <SidebarGroup>
              <SidebarGroupLabel>{sectionTitles.business}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sections.business.filter(item => item.section === "business").map((item) => (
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
                      
                      {/* Sub menu for business info section */}
                      {item.href === "/business-info/summary" && sections.business_sub && (
                        <SidebarMenuSub>
                          {sections.business_sub.map((subItem) => (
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
          )}

          {/* Analysis Section */}
          {sections.analysis && (
            <SidebarGroup>
              <SidebarGroupLabel>{sectionTitles.analysis}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sections.analysis.map((item) => (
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
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          {/* Management Section */}
          {sections.management && (
            <SidebarGroup>
              <SidebarGroupLabel>{sectionTitles.management}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sections.management.map((item) => (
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
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}

          {/* Settings and Other Section */}
          {sections.settings && (
            <SidebarGroup>
              {sectionTitles.settings && <SidebarGroupLabel>{sectionTitles.settings}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu>
                  {sections.settings.map((item) => (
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
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          )}
        </SidebarContent>
        
        <SidebarFooter className="p-4 border-t">
          <div className="w-full">
            <UserProfileButton />
          </div>
        </SidebarFooter>
      </Sidebar>
    );
  } catch (error) {
    console.error("Sidebar error:", error);
    // Fallback UI when SidebarProvider is not available
    return null;
  }
}
