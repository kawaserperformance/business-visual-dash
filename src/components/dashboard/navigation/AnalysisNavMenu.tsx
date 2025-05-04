
import React from "react";
import { Link } from "react-router-dom";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { BarChart } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavigationSubMenu } from "./NavigationSubMenu";

interface AnalysisNavMenuProps {
  items: {
    href: string;
    icon: React.ElementType;
    label: string;
  }[];
  isActiveRoute: (href: string) => boolean;
}

export const AnalysisNavMenu: React.FC<AnalysisNavMenuProps> = ({ items, isActiveRoute }) => {
  const isAnalysisActive = 
    isActiveRoute("/break-even") || 
    isActiveRoute("/marketing") || 
    isActiveRoute("/ad-budget-allocation");

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={cn(
          isAnalysisActive ? "bg-accent text-accent-foreground" : ""
        )}
      >
        <BarChart className="h-4 w-4 ml-2" />
        التحليلات
      </NavigationMenuTrigger>
      <NavigationSubMenu items={items} isActiveRoute={isActiveRoute} />
    </NavigationMenuItem>
  );
};
