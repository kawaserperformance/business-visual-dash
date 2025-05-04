
import React from "react";
import { NewSidebar } from "@/components/dashboard/NewSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardSyncIndicator } from "@/components/dashboard/DashboardSyncIndicator";
import { SidebarProvider } from "@/components/ui/sidebar";

export interface DashboardLayoutProps {
  children: React.ReactNode;
  heading?: string;
  subheading?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ 
  children, 
  heading = "لوحة التحكم", 
  subheading 
}) => {
  return (
    <SidebarProvider>
      <div className="bg-background min-h-screen flex flex-col w-full">
        <DashboardHeader heading={heading} subheading={subheading} />
        <div className="flex flex-1">
          <NewSidebar />
          <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
            <div className="container mx-auto">
              {children}
            </div>
            <DashboardSyncIndicator />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};
