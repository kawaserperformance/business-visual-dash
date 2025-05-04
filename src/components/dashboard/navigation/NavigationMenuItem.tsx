
import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";

interface NavigationMenuItemProps {
  icon: React.ElementType;
  label: string;
  href: string;
  isActive: boolean;
}

export const NavigationMenuLinkItem: React.FC<NavigationMenuItemProps> = ({ 
  icon: Icon, 
  label, 
  href, 
  isActive 
}) => {
  return (
    <Link to={href}>
      <NavigationMenuLink
        className={cn(
          navigationMenuTriggerStyle(),
          isActive ? "bg-accent text-accent-foreground" : ""
        )}
      >
        <Icon className="h-4 w-4 ml-2" />
        {label}
      </NavigationMenuLink>
    </Link>
  );
};
