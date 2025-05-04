
import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Database } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavigationSubMenu } from "./NavigationSubMenu";

interface BusinessNavMenuProps {
  subItems: {
    href: string;
    icon: React.ElementType;
    label: string;
  }[];
  isActiveRoute: (href: string) => boolean;
}

export const BusinessNavMenu: React.FC<BusinessNavMenuProps> = ({ subItems, isActiveRoute }) => {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger 
        className={cn(
          isActiveRoute("/business-info") ? "bg-accent text-accent-foreground" : ""
        )}
      >
        <Database className="h-4 w-4 ml-2" />
        بيانات النشاط
      </NavigationMenuTrigger>
      <NavigationSubMenu 
        items={subItems} 
        isActiveRoute={isActiveRoute}
        columns={2}
      />
    </NavigationMenuItem>
  );
};
