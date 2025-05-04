
import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface GrowthMetricCardProps {
  title: string;
  value: string;
  subtitle: string;
  className?: string;
  highlightColor?: string;
  isPositive?: boolean;
}

export function GrowthMetricCard({ 
  title, 
  value, 
  subtitle, 
  className,
  highlightColor = "bg-primary",
  isPositive 
}: GrowthMetricCardProps) {
  // تحديد لون الإبراز بناءً على قيمة isPositive إذا تم توفيرها
  const highlightColorClass = isPositive !== undefined 
    ? isPositive 
      ? "bg-green-500" 
      : "bg-red-500" 
    : highlightColor;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 10 }}
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
      className={cn(
        "rounded-lg bg-white dark:bg-card border border-border/50 p-3 relative overflow-hidden group",
        "hover:shadow-brand transition-all duration-300",
        className
      )}
    >
      {/* Title */}
      <div className="text-sm text-muted-foreground mb-1">{title}</div>
      
      {/* Value */}
      <div className="text-lg font-bold mb-1 text-custom-navy dark:text-white">{value}</div>
      
      {/* Subtitle */}
      <div className="text-xs text-muted-foreground">{subtitle}</div>
      
      {/* Decorative highlight */}
      <div className={cn(
        "absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700 ease-out",
        highlightColorClass
      )} />
    </motion.div>
  );
}
