
import React from "react";
import { 
  Sidebar,
  SidebarContent,
  useSidebar
} from "@/components/ui/sidebar";
import { getSidebarSections, sectionTitles } from "./sidebar/SidebarSections";
import { SidebarSection } from "./sidebar/SidebarSection";
import { SidebarHeader } from "./sidebar/SidebarHeader";
import { SidebarFooter } from "./sidebar/SidebarFooter";
import { NavigationItemType } from "./navigation/types";

export function NewSidebar() {
  const sections = getSidebarSections();
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  
  try {
    // This will throw if we're not inside a SidebarProvider
    useSidebar();

    return (
      <Sidebar side="right" variant="sidebar" collapsible="icon">
        <SidebarHeader collapsed={collapsed} />
        
        <SidebarContent className="py-2">
          {/* Main Navigation */}
          {sections.main && (
            <SidebarSection 
              items={sections.main as NavigationItemType[]} 
            />
          )}

          {/* Business Data Section */}
          {sections.business && (
            <SidebarSection 
              title={sectionTitles.business}
              items={sections.business.filter(item => item.section === "business") as NavigationItemType[]}
              subItems={sections.business_sub as NavigationItemType[]}
              parentRoute="/business-info/summary"
            />
          )}

          {/* Analysis Section */}
          {sections.analysis && (
            <SidebarSection 
              title={sectionTitles.analysis}
              items={sections.analysis as NavigationItemType[]}
            />
          )}

          {/* Management Section */}
          {sections.management && (
            <SidebarSection 
              title={sectionTitles.management}
              items={sections.management as NavigationItemType[]}
            />
          )}

          {/* Settings and Other Section */}
          {sections.settings && (
            <SidebarSection 
              title={sectionTitles.settings}
              items={sections.settings as NavigationItemType[]}
            />
          )}
        </SidebarContent>
        
        <SidebarFooter collapsed={collapsed} />
      </Sidebar>
    );
  } catch (error) {
    console.error("Sidebar error:", error);
    // Fallback UI when SidebarProvider is not available
    return null;
  }
}
