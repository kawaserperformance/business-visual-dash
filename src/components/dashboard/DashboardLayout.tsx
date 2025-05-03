
import React, { ReactNode } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardSyncIndicator } from "@/components/dashboard/DashboardSyncIndicator";
import { BusinessProvider } from "@/contexts/BusinessContext";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <BusinessProvider>
      <SidebarProvider>
        <div className="flex h-screen overflow-hidden w-full">
          <DashboardSidebar />
          <div className="flex-1 overflow-auto">
            <div className="relative container py-6">
              <div className="flex items-center mb-4">
                <SidebarTrigger className="mr-4" />
                <DashboardSyncIndicator />
              </div>
              {children}
            </div>
          </div>
        </div>
      </SidebarProvider>
    </BusinessProvider>
  );
};

