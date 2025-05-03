
import React from "react";
import { DashboardSyncIndicator } from "./DashboardSyncIndicator";
import UserProfileButton from "../auth/UserProfileButton";
import { NotificationCenter } from "@/components/notifications/NotificationCenter";
import { useMediaQuery } from "@/hooks/use-media-query";

interface DashboardHeaderProps {
  heading: string;
  subheading?: string;
  children?: React.ReactNode;
  setSidebarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  sidebarOpen?: boolean;
}

export function DashboardHeader({ heading, subheading, children, setSidebarOpen, sidebarOpen }: DashboardHeaderProps) {
  const isMobile = useMediaQuery("(max-width: 640px)");
  
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b mb-6">
      <div>
        <h1 className="text-2xl font-bold">{heading}</h1>
        {subheading && <p className="text-muted-foreground mt-1">{subheading}</p>}
      </div>
      <div className="flex items-center space-x-4 mt-4 sm:mt-0">
        <DashboardSyncIndicator />
        <NotificationCenter variant={isMobile ? "sheet" : "popover"} />
        <UserProfileButton />
        {children}
      </div>
    </div>
  );
}
