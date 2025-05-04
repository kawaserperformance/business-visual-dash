
import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavigationSubMenu } from "./NavigationSubMenu";

interface ManagementNavMenuProps {
  items: {
    href: string;
    icon: React.ElementType;
    label: string;
  }[];
  isActiveRoute: (href: string) => boolean;
}

export const ManagementNavMenu: React.FC<ManagementNavMenuProps> = ({ items, isActiveRoute }) => {
  const isManagementActive = 
    isActiveRoute("/business-rules") || 
    isActiveRoute("/inventory") || 
    isActiveRoute("/data-relationships");

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={cn(
          isManagementActive ? "bg-accent text-accent-foreground" : ""
        )}
      >
        <FileText className="h-4 w-4 ml-2" />
        الإدارة
      </NavigationMenuTrigger>
      <NavigationSubMenu items={items} isActiveRoute={isActiveRoute} />
    </NavigationMenuItem>
  );
};
