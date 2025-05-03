
import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavItemProps { 
  to: string; 
  label: string; 
  completion: number;
  isActive: boolean;
}

export const NavItem = memo(function NavItem({ to, label, completion, isActive }: NavItemProps) {
  // تحديد لون شريط التقدم بناءً على نسبة الإكمال
  const getProgressBarColor = () => {
    if (completion >= 100) return "bg-green-500";
    if (completion >= 60) return "bg-blue-500";
    if (completion >= 30) return "bg-amber-500";
    return "bg-red-500";
  };
  
  return (
    <NavLink 
      to={to} 
      className={({ isActive: routeActive }) => cn(
        "flex items-center justify-between p-2 rounded-md transition-colors",
        (isActive || routeActive)
          ? "bg-primary/10 text-primary" 
          : "hover:bg-muted-foreground/10"
      )}
    >
      <span>{label}</span>
      <div className="flex items-center gap-2">
        <div className="w-12 bg-muted rounded-full h-1.5 overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full",
              getProgressBarColor()
            )}
            style={{ width: `${completion}%` }}
          ></div>
        </div>
        <span className="text-xs text-muted-foreground">
          {completion}%
        </span>
      </div>
    </NavLink>
  );
});
