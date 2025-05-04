
import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

interface NavigationSubMenuItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

interface NavigationSubMenuProps {
  items: NavigationSubMenuItem[];
  isActiveRoute: (href: string) => boolean;
  columns?: number;
}

export const NavigationSubMenu: React.FC<NavigationSubMenuProps> = ({ 
  items, 
  isActiveRoute,
  columns = 1
}) => {
  return (
    <NavigationMenuContent>
      <div className={`grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-${columns}`}>
        {items.map((item) => (
          <div key={item.href}>
            <Link
              to={item.href}
              className={cn(
                "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                isActiveRoute(item.href) ? "bg-accent text-accent-foreground" : ""
              )}
            >
              <div className="flex items-center">
                <item.icon className="h-4 w-4 ml-2" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </NavigationMenuContent>
  );
};
