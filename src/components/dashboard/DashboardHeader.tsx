
import React from "react";
import { DashboardSyncIndicator } from "./DashboardSyncIndicator";
import UserProfileButton from "../auth/UserProfileButton";

interface DashboardHeaderProps {
  heading: string;
  subheading?: string;
  children?: React.ReactNode;
  setSidebarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  sidebarOpen?: boolean;
  icon?: React.ReactNode; // Added the icon prop
}

export function DashboardHeader({ heading, subheading, children, setSidebarOpen, sidebarOpen, icon }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b mb-6">
      <div>
        <div className="flex items-center">
          {icon && <span className="mr-2">{icon}</span>}
          <h1 className="text-2xl font-bold">{heading}</h1>
        </div>
        {subheading && <p className="text-muted-foreground mt-1">{subheading}</p>}
      </div>
      <div className="flex items-center space-x-4 mt-4 sm:mt-0">
        <DashboardSyncIndicator />
        <UserProfileButton />
        {children}
      </div>
    </div>
  );
}
