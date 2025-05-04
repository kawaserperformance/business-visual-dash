
import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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
    if (completion >= 60) return "bg-primary";
    if (completion >= 30) return "bg-amber-500";
    return "bg-red-500";
  };
  
  return (
    <NavLink 
      to={to} 
      className={({ isActive: routeActive }) => cn(
        "flex items-center justify-between p-3 rounded-md transition-all",
        (isActive || routeActive)
          ? "bg-primary/10 text-primary font-semibold border-r-4 border-primary" 
          : "hover:bg-muted-foreground/10"
      )}
    >
      {({ isActive: routeActive }) => (
        <>
          <span className={cn(
            (isActive || routeActive) ? "text-primary" : "text-foreground"
          )}>
            {label}
          </span>
          <div className="flex items-center gap-2">
            <div className="w-16 bg-muted/50 rounded-full h-2 overflow-hidden">
              <motion.div 
                className={cn(
                  "h-full rounded-full",
                  getProgressBarColor()
                )}
                style={{ width: `${completion}%` }}
                initial={{ width: 0 }}
                animate={{ width: `${completion}%` }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
            </div>
            <span className={cn(
              "text-xs",
              completion >= 100 ? "text-green-500 font-bold" : "text-muted-foreground"
            )}>
              {completion}%
            </span>
          </div>
        </>
      )}
    </NavLink>
  );
});
