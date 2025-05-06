
import React from "react";
import { SidebarHeader as Header, useSidebar } from "@/components/ui/sidebar";

interface SidebarHeaderProps {
  collapsed?: boolean;
}

export function SidebarHeader({ collapsed }: SidebarHeaderProps) {
  const { state } = useSidebar();
  const isCollapsed = collapsed !== undefined ? collapsed : state === "collapsed";
  
  return (
    <Header className="p-2 h-16 flex items-center justify-center">
      <h1 className="font-bold text-xl">لوحة التحكم</h1>
    </Header>
  );
}
