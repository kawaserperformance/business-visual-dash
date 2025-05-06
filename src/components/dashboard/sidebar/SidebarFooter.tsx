
import React from "react";
import { SidebarFooter as Footer, useSidebar } from "@/components/ui/sidebar";
import UserProfileButton from "@/components/auth/UserProfileButton";

interface SidebarFooterProps {
  collapsed?: boolean;
}

export function SidebarFooter({ collapsed }: SidebarFooterProps) {
  const { state } = useSidebar();
  const isCollapsed = collapsed !== undefined ? collapsed : state === "collapsed";
  
  return (
    <Footer className="p-4 border-t">
      <div className="w-full">
        <UserProfileButton />
      </div>
    </Footer>
  );
}
