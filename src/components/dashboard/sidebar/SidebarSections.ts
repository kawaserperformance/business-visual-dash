
import { navigationConfig } from "@/components/dashboard/NavigationLinks";
import { NavigationItemType, NavigationSectionType } from "../navigation/types";

// Group navigation items by section
export const getSidebarSections = (): NavigationSectionType => {
  const sections = navigationConfig.reduce((acc, item) => {
    const section = item.section || "other";
    if (!acc[section]) {
      acc[section] = [];
    }
    acc[section].push(item as NavigationItemType);
    return acc;
  }, {} as NavigationSectionType);
  
  return sections;
};

// Define section titles
export const sectionTitles: Record<string, string> = {
  main: "",
  business: "بيانات النشاط",
  business_sub: "",
  analysis: "التحليلات",
  management: "الإدارة",
  settings: ""
};
