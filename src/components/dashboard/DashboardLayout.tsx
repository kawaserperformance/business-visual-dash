
import React from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardSyncIndicator } from "@/components/dashboard/DashboardSyncIndicator";
import UserProfileButton from "@/components/auth/UserProfileButton";
import { TopNavigationMenu } from "@/components/dashboard/TopNavigationMenu";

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
    <div className="bg-background min-h-screen flex flex-col w-full">
      <DashboardHeader heading={heading} subheading={subheading}>
        <div className="flex-grow flex items-center justify-center md:justify-start">
          <TopNavigationMenu />
        </div>
        <div className="flex items-center space-x-2 sm:space-x-4 rtl:space-x-reverse">
          <DashboardSyncIndicator />
          <UserProfileButton />
        </div>
      </DashboardHeader>
      <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
        <div className="container mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
