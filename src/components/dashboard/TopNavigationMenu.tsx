
import React from "react";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "@/components/ui/navigation-menu";
import { Home, Settings } from "lucide-react";
import { useResponsive } from "@/hooks/use-responsive";
import { MobileNavMenu } from "./navigation/MobileNavMenu";
import { NavigationMenuLinkItem } from "./navigation/NavigationMenuItem";
import { BusinessNavMenu } from "./navigation/BusinessNavMenu";
import { AnalysisNavMenu } from "./navigation/AnalysisNavMenu";
import { ManagementNavMenu } from "./navigation/ManagementNavMenu";
import { useNavigation } from "./navigation/useNavigation";

export const TopNavigationMenu = () => {
  const { isMobile } = useResponsive();
  const { sections, isActiveRoute } = useNavigation();

  // If on mobile, render the mobile menu
  if (isMobile) {
    return <MobileNavMenu />;
  }

  return (
    <NavigationMenu className="mx-2 max-w-full justify-start">
      <NavigationMenuList className="space-x-2 rtl:space-x-reverse">
        {/* الصفحة الرئيسية */}
        <NavigationMenuItem>
          <NavigationMenuLinkItem
            icon={Home}
            label="الرئيسية"
            href="/"
            isActive={isActiveRoute("/")}
          />
        </NavigationMenuItem>

        {/* قائمة بيانات النشاط */}
        <BusinessNavMenu 
          subItems={sections.business_sub || []} 
          isActiveRoute={isActiveRoute} 
        />

        {/* قائمة التحليلات */}
        <AnalysisNavMenu 
          items={sections.analysis || []} 
          isActiveRoute={isActiveRoute} 
        />

        {/* قائمة الإدارة */}
        <ManagementNavMenu 
          items={sections.management || []} 
          isActiveRoute={isActiveRoute} 
        />

        {/* الإعدادات */}
        <NavigationMenuItem>
          <NavigationMenuLinkItem
            icon={Settings}
            label="الإعدادات"
            href="/settings"
            isActive={isActiveRoute("/settings")}
          />
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
};
