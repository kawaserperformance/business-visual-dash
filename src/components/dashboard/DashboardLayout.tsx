
import React, { ReactNode, useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardSyncIndicator } from "@/components/dashboard/DashboardSyncIndicator";
import { BusinessProvider } from "@/contexts/BusinessContext";

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <BusinessProvider>
      <div className="flex h-screen overflow-hidden">
        <DashboardSidebar open={sidebarOpen} />
        <div className="flex-1 overflow-auto">
          <div className="relative container py-6">
            <DashboardSyncIndicator />
            {children}
          </div>
        </div>
      </div>
    </BusinessProvider>
  );
};
