
import { useLocation } from "react-router-dom";
import { navigationConfig } from "@/components/dashboard/NavigationLinks";

export const useNavigation = () => {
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

  return {
    sections,
    isActiveRoute
  };
};
