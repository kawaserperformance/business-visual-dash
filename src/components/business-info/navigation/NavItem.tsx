
import React from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

interface NavItemProps { 
  to: string; 
  label: string; 
  completion: number;
  isActive: boolean;
}

export function NavItem({ to, label, completion, isActive }: NavItemProps) {
  return (
    <NavLink 
      to={to} 
      className={({ isActive }) => cn(
        "flex items-center justify-between p-2 rounded-md transition-colors",
        isActive 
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
              completion >= 100 
                ? "bg-green-500"
                : completion >= 60
                  ? "bg-blue-500"
                  : completion >= 30
                    ? "bg-amber-500"
                    : "bg-red-500"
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
}
