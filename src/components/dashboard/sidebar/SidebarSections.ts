
import { navigationConfig } from "@/components/dashboard/NavigationLinks";

// Group navigation items by section
export const getSidebarSections = () => {
  const sections = navigationConfig.reduce((acc, item) => {
    const section = item.section || "other";
    if (!acc[section]) {
      acc[section] = [];
    }
    acc[section].push(item);
    return acc;
  }, {} as Record<string, typeof navigationConfig>);
  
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
